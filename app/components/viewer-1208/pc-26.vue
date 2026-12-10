<!-- 26 PC · 튜토리얼 · 영상 생성 전 점검 — source: parts/screens-26-30.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="screen-26" class="screen" data-title="26 PC · 튜토리얼 · 영상 생성 전 점검" style="max-width:1280px;margin:0 auto;background:#0e0e10;color:#ececee;font-family:'Noto Sans KR',sans-serif;font-size:14px;line-height:1.5;border-bottom:1px solid #2a2a2e">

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
      <span class="muted">만들기 / 영상 생성</span>
      <button class="btn btn-outline">▶ 사용법 따라 하기</button>
    </div>
    <h1 style="font-size:28px;margin:14px 0 0;color:#ececee">영상 생성</h1>
    
    <div style="display:flex;gap:24px;align-items:flex-start">
<div style="width:520px;flex:none">
  <div style="font-size:15px;font-weight:700;margin:18px 0 6px">모델</div>
  <button class="btn btn-outline" style="width:100%;text-align:left;padding:10px 14px">Seedance 2.5 · 최대 30초 · 1080p <span style="float:right">▾</span></button>
  <div style="display:flex;gap:4px;margin-top:14px;flex-wrap:wrap">
    <button class="btn btn-dark">글</button><button class="btn">첫/끝 프레임</button><button class="btn">레퍼런스</button><button class="btn">편집</button><button class="btn">늘리기</button>
    <span class="muted" style="font-size:13px">· 480p~1080p · 4~30초 · 초안 지원</span>
  </div>
  <div class="muted" style="font-size:13px;margin-top:6px">참조: 이미지 30 · 영상 10 · 오디오 10 (최대 50개)</div>
  <div style="font-size:15px;font-weight:700;margin:18px 0 6px">모드</div>
  <div style="display:flex;gap:6px">
    <button class="btn btn-outline" style="flex:1;padding:12px 4px">Text to Video</button>
    <button class="btn" style="flex:1;padding:12px 4px">Image to Video</button>
    <button class="btn" style="flex:1;padding:12px 4px">Reference to Video</button>
    <button class="btn" style="flex:1;padding:12px 4px">Edit Video</button>
    <button class="btn" style="flex:1;padding:12px 4px">Extend Video</button>
  </div>
  <div class="card" style="margin-top:14px;padding:14px">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b>Reference to Video 입력</b><span class="muted">0 / 30장</span>
      <button class="btn">에셋 관리 ›</button>
    </div>
    <div style="display:flex;gap:8px;margin-top:12px">
      <button class="btn btn-outline" style="flex:1;height:104px">+ @Image1<br><span class="chip">필수</span></button>
      <button class="btn" style="flex:1;height:104px">+ @Image2 선택</button>
      <button class="btn" style="flex:1;height:104px">+ @Image3 선택</button>
      <button class="btn" style="flex:1;height:104px">+ @Image4 선택</button>
    </div>
    <p class="muted" style="font-size:13px;margin:10px 0 0">넣은 순서대로 @Image1, @Image2…로 프롬프트에서 부릅니다.</p>
  </div>
  <div style="display:flex;align-items:center;gap:8px;margin-top:16px">
    <b style="font-size:15px">프롬프트</b><span class="muted" style="font-size:13px">@를 치면 내 에셋을 불러와요</span>
    <span style="flex:1"></span>
    <button class="btn">A−</button><span class="muted">13px</span><button class="btn">A+</button>
  </div>
  <textarea style="width:100%;box-sizing:border-box;height:110px;margin-top:8px;padding:10px;background:#161618;border:1px solid #2a2a2e;border-radius:8px;color:#ececee;font-size:13px;line-height:1.5;resize:vertical">Family commercial, everyone in the right seat, 10 seconds, one continuous shot.

Setup. 16:9, 10 seconds, real-time speed, one continuous shot with no cuts. References: @Image1 is the house, driveway and car seen from across the street, @Image2 is the dad, @Image3 is the mom, @Image4 is the son, @Image5 is the baby, @Image6 is the baby car seat.

Characters. The dad is a man in his early forties with short brown hair, a light stubble and a calm, friendly face. He wears an olive green cotton jacket over a plain white T-shirt, dark blue jeans and white sneakers. The mom is a woman in her late thirties with dark hair tied back in a low ponytail. She wears a cream knit cardigan over a light blue striped shirt, beige trousers, a small brown crossbody bag and white sneakers. The son is about six years old, with short light brown hair. He wears a navy and red windbreaker, beige shorts and navy sneakers. The baby is about nine months old, in a soft yellow one-piece with a small pink hair clip and a light blue pacifier. Keep every face, hairstyle and outfit exactly the same from the first frame to the last frame.

Location. A quiet suburban street on a clear Saturday morning in early summer. A modern two-story house with dark gray panel siding, warm wood trim around the windows, a white front door, a few concrete steps and a flat overhang above the entrance. A narrow flower bed runs along the front wall. On the right side of the house there is an open carport, and a dark gray mid-size SUV is parked on the concrete driveway with its nose pointing toward the street. A young tree with a thin trunk stands on the left side of the lawn, and a white neighbor house with a tall green tree is visible on the right. The lawn is freshly cut and bright green. The sky is pale blue with almost no clouds.

Action, moment by moment.

From 0.0 to 1.0 seconds: The family is already close to the car. The dad stands at the back of the car near the carport, holding the baby upright against his chest with both arms; the baby has the pacifier in her mouth. The mom stands in the middle of the path between the steps and the driveway, in front of the flower bed. The son is right behind her, about seventy centimeters toward the steps. The dad is smiling and relaxed. The camera is placed across the street, at eye level, looking at the front right corner of the car and the house behind it, and it stays completely still for the whole shot.

From 1.0 to 2.0 seconds: The mom and the son start walking across the edge of the lawn toward the passenger side of the car. The son walks right next to his mom, holding the strap of her bag. The dad turns and walks around the back of the car toward the driver&#x27;s side, carrying the baby carefully.

From 2.0 to 3.0 seconds: The mom reaches the front passenger door, takes the handle with her right hand and opens it. The door swings outward toward the camera, and the open door forms a narrow V-shaped gap with the body of the car. The son stops at the rear passenger door right behind her.

From 3.0 to 4.0 seconds: The son opens the rear passenger door himself, pulling it with both hands. He turns sideways and steps into the gap between the door and the car, then climbs up onto the rear seat and sits behind his mom&#x27;s seat. Part of his body is hidden by the door panel and the front seat, but his head and shoulders stay visible through the window.

From 4.0 to 5.0 seconds: The mom turns sideways, steps into the gap between her open door and the car, lowers herself into the front passenger seat and pulls her legs in. On the far side of the car, the dad reaches the rear door behind the driver&#x27;s seat and opens it. Only his head and shoulders are visible above the roof line of the car.

From 5.0 to 6.0 seconds: The dad leans into the rear door and lowers the baby into the gray car seat behind the driver&#x27;s seat. His upper body disappears for a moment behind the car, then he straightens up again. Inside the car, the front seats hide the baby seat, so the baby is not visible from this angle, which is correct and expected.

From 6.0 to 7.0 seconds: The mom pulls her door closed. The son pulls his door closed. Both doors shut with a firm, solid thud one after another. The dad closes the rear door on his side and walks toward the driver&#x27;s door.

From 7.0 to 8.5 seconds: The dad opens the driver&#x27;s door. His head and shoulders are visible over the roof as he turns sideways, steps into the gap and lowers himself into the driver&#x27;s seat. Through the windshield we can see him settle in behind the steering wheel.

From 8.5 to 10.0 seconds: The dad closes the driver&#x27;s door. Through the windows we can see the whole family seated correctly: dad behind the wheel, mom in the front passenger seat, the son behind his mom. The car sits still in the sunlight. Hold on this calm, finished picture until the end of the shot.

Light and look. Soft, bright morning sunlight comes from the upper left, so the front of the house is evenly lit and the shadows on the driveway are short and slightly soft. Colors stay natural and true to life: the green of the lawn is fresh but not oversaturated, the skin tones are warm and healthy, and the dark gray car keeps clear reflections of the sky and trees on its windows and paint. The image looks like it was filmed on a real camera with a natural lens, with a gentle depth of field where the family is sharp and the far background is only slightly softer. There is no visible grain, no color filter and no stylized look.

Sound. Only natural sounds from the scene and the spoken lines. Birds in the trees, a light breeze moving the leaves, footsteps on concrete and grass, the click of each car door handle, the heavier thud of each door closing, the soft rustle of clothes, and the faint sound of a car passing far away on another street. There is no background music, no score, no humming and no sound effects that are not part of the scene.

Camera notes. Keep the camera height and lens the same for the whole shot unless a cut is described. Do not add zooms, dolly moves or shakes that are not written here. Keep the horizon level. Keep the whole car inside the frame in the outside shots, with some lawn in front of it and the roof line of the house above it.

Performance notes. Everyone moves at a normal real-life speed, not slow motion and not sped up. People keep breathing and blinking, and their clothes move naturally when they walk and sit. Hands touch handles and doors properly; nobody passes through a door or a seat. When a line is spoken, the mouth moves only during the line and closes right after.

Consistency notes. The car keeps the same color, shape and position on the driveway from start to finish. The house, trees and neighbor house do not move or change. The light direction stays the same. Nobody new appears in the scene, and nobody disappears unless they get into the car.

Things to avoid. No text, captions, logos or watermarks on screen. No extra people walking in the background. No other cars parked in front of the house. No change of weather or time of day. No cartoon look, no 3D render look and no game graphics look. The final result should look like real footage from a family commercial filmed on a real street.

Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.

Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.

Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.

Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.

Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.

Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.

Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.

Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</textarea>
  <p class="muted" style="font-size:13px">작성하는 동안 프롬프트·레퍼런스가 자동 저장됩니다 (창을 닫아도 그대로)</p>
  <div style="display:flex;gap:6px;align-items:center;margin-top:12px;flex-wrap:wrap">
    <button class="btn btn-outline">Draft</button>
    <button class="btn">480p 🔒</button>
    <button class="btn">16:9 ▾</button>
    <button class="btn">길이 ▾</button>
    <button class="btn">🔊 소리 켬</button>
  </div>
  <div class="card" style="margin-top:14px;padding:12px 14px">
    <b>생성 전 점검</b>
    <div style="margin-top:8px">✕ 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요 <button class="btn btn-outline">추가하러 가기 →</button></div>
    <div style="margin-top:8px;color:#ff8f9d">{`✕ 프롬프트가 가리키는 레퍼런스 칸이 비어 있어요 `} <span class="chip">@Image1</span>, <span class="chip">@Image2</span>, <span class="chip">@Image3</span>, <span class="chip">@Image4</span>, <span class="chip">@Image5</span>, <span class="chip">@Image6</span></div>
    <div style="margin-top:8px">✓ Draft 켜짐 — 마음에 들면 고화질 최종(1080p)은 결과 카드에서</div>
    <div style="margin-top:8px">✕ 길이를 골라 주세요. 고르면 예상 차감이 보여요 <button class="btn btn-outline">길이 고르기 →</button></div>
    <div class="muted" style="margin-top:8px">생성이 꺼진 이유 · 필요한 입력 · @Image1 — 추가하면 생성할 수 있어요</div>
  </div>
  <div class="card" style="margin-top:14px;padding:12px 14px;display:flex;gap:10px;align-items:center">
    <span>저장 위치</span><b>안3 가족 SUV 광고 › 집 앞 → 차 안</b>
    <span style="flex:1"></span><button class="btn">바꾸기</button>
  </div>
  <div style="margin-top:14px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">
    <span>Draft · 480p · 길이를 고르면 예상 차감이 보여요</span><button class="btn btn-outline">5초 추천</button>
  </div>
  <div class="muted" style="font-size:13px;margin-top:6px">1080p 최종은 결과 카드에서 따로 · 1,130 크레딧</div>
  <div style="margin-top:12px"><button class="btn" disabled style="width:100%;padding:12px;font-size:15px;background:#26262b;color:#888">길이를 골라 주세요</button></div>
  <div style="display:flex;justify-content:space-between;margin-top:12px">
    <button class="btn">🔔 끝나면 알림</button><span class="muted">잔액 52,587</span>
  </div>
</div>
<div style="flex:1;min-width:320px">
  <div style="display:flex;align-items:center;gap:10px;margin:18px 0 10px">
    <b style="font-size:15px">생성 기록 · 5개</b><span style="flex:1"></span>
    <span class="muted">레퍼런스 크기</span>
    <input type="range" value="28" style="width:120px">
  </div>
  
<div class="card" style="padding:14px;margin-bottom:16px">
  <div style="display:flex;gap:14px;flex-wrap:wrap">
    <div style="flex:1;min-width:280px"><div class="img-ph" style="aspect-ratio:16/9">영상 · G1 파트1 4차 — 잘못 탄 가족 (1080p 최종)</div></div>
    <div style="flex:1;min-width:280px">
      <div style="display:flex;align-items:center;gap:6px">
        <b style="font-size:15px">G1 파트1 4차 — 잘못 탄 가족</b><button class="btn">✎</button>
        <span style="flex:1"></span>
        <button class="btn btn-outline">480p 초안</button>
        <button class="btn">1080p 최종</button>
        <button class="btn">＋</button><button class="btn">★</button>
      </div>
      <p class="muted" style="font-size:13px;margin:8px 0">📄 안3가족SUV광고_EP01_S01_C1_1080p.mp4</p>
      <p class="muted" style="font-size:13px;margin:0">Seedance 2.5 · Reference to Video · 10,214자 · 11월 10일 14:02 시작 · 1분 48초</p>
      <div style="margin:8px 0"><button class="btn">A−</button> <span class="muted">12.5px</span> <button class="btn">A+</button></div>
      <div style="max-height:100px;overflow:hidden;font-size:13px;line-height:1.55;color:#cfcfd5"><p style="margin:0 0 10px">Family commercial, wrong seats, 8 seconds, one hard cut at 5.5 seconds.</p>
<p style="margin:0 0 10px">Setup. 16:9, 8 seconds, real-time speed. The first part (0 to 5.5 seconds) is a wide shot outside the house, and the second part (5.5 to 8 seconds) is inside the car. References: <span class="chip">@Image1</span> is the house and driveway, <span class="chip">@Image2</span> is the car interior seen from the passenger seat, <span class="chip">@Image3</span> is the rear seat with the baby car seat, <span class="chip">@Image4</span> is the dad, <span class="chip">@Image5</span> is the mom, <span class="chip">@Image6</span> is the son, <span class="chip">@Image7</span> is the baby, <span class="chip">@Image8</span> is the baby car seat and the pacifier.</p>
<p style="margin:0 0 10px">Characters. The dad is a man in his early forties with short brown hair, a light stubble and a calm, friendly face. He wears an olive green cotton jacket over a plain white T-shirt, dark blue jeans and white sneakers. The mom is a woman in her late thirties with dark hair tied back in a low ponytail. She wears a cream knit cardigan over a light blue striped shirt, beige trousers, a small brown crossbody bag and white sneakers. The son is about six years old, with short light brown hair. He wears a navy and red windbreaker, beige shorts and navy sneakers. The baby is about nine months old, in a soft yellow one-piece with a small pink hair clip and a light blue pacifier. Keep every face, hairstyle and outfit exactly the same from the first frame to the last frame.</p>
<p style="margin:0 0 10px">Location. A quiet suburban street on a clear Saturday morning in early summer. A modern two-story house with dark gray panel siding, warm wood trim around the windows, a white front door, a few concrete steps and a flat overhang above the entrance. A narrow flower bed runs along the front wall. On the right side of the house there is an open carport, and a dark gray mid-size SUV is parked on the concrete driveway with its nose pointing toward the street. A young tree with a thin trunk stands on the left side of the lawn, and a white neighbor house with a tall green tree is visible on the right. The lawn is freshly cut and bright green. The sky is pale blue with almost no clouds.</p>
<p style="margin:0 0 10px">Action, moment by moment.</p>
<p style="margin:0 0 10px">From 0.0 to 0.5 seconds: The family is already outside, walking on the concrete path from the front steps toward the driveway. The son is in front, a few steps ahead, swinging his arms. The dad walks about one meter behind him with relaxed shoulders. The mom is still at the bottom of the steps holding the baby against her chest with both arms. The camera is still, placed on the sidewalk across from the house, showing the whole front of the house, the lawn and the car.</p>
<p style="margin:0 0 10px">From 0.5 to 1.0 seconds: The son speeds up into a light run, his sneakers tapping on the concrete. He looks back once over his shoulder toward his dad with a grin, as if racing him. The dad smiles and keeps his normal walking pace. The mom steps off the last step onto the path and adjusts the baby higher on her shoulder. The baby holds the pacifier in her mouth and looks at the car.</p>
<p style="margin:0 0 10px">From 1.0 to 1.5 seconds: The son reaches the driver&#x27;s side of the car first. He stops right next to the front door, stretches up on his toes and reaches for the handle with his right hand. The dad is now halfway across the lawn, walking toward the back of the car. The mom walks along the path toward the passenger side, staying close to the flower bed.</p>
<p style="margin:0 0 10px">From 1.5 to 2.0 seconds: The son pulls the driver&#x27;s door open with both hands. The door swings out slowly toward the camera, showing part of the black interior and the steering wheel. He looks very proud of himself. The dad glances at the son but does not stop him; he is busy thinking about the baby seat in the back.</p>
<p style="margin:0 0 10px">From 2.0 to 2.5 seconds: The son climbs up into the driver&#x27;s seat, one knee first, then pulls himself in. His head is barely higher than the steering wheel. The dad reaches the back corner of the car near the carport. The mom reaches the front passenger door and opens it with her free hand while keeping the baby secure with the other arm.</p>
<p style="margin:0 0 10px">From 2.5 to 3.0 seconds: The dad walks along the driver&#x27;s side toward the rear door, passing the open front door. He does not look inside. He opens the rear door behind the driver&#x27;s seat with his right hand and leans in slightly to look at the gray baby car seat installed there. The mom turns sideways and starts to sit down in the front passenger seat with the baby still in her arms.</p>
<p style="margin:0 0 10px">From 3.0 to 3.5 seconds: Instead of putting the baby in the car seat, the dad, distracted, turns his back to the seat and lowers himself into it himself. He bends his knees, ducks his head under the door frame and squeezes his hips into the narrow plastic shell of the baby seat. His jacket bunches up around his shoulders. The mom is now seated in the front passenger seat with the baby on her lap.</p>
<p style="margin:0 0 10px">From 3.5 to 4.0 seconds: The dad pulls his knees up toward his chest because there is no room for his legs. His shoulders press against the padded side wings of the car seat. He reaches out and pulls the rear door closed with a soft thud. The son, in the driver&#x27;s seat, grips the steering wheel with both hands and looks at it with wide eyes.</p>
<p style="margin:0 0 10px">From 4.0 to 4.5 seconds: The mom closes her door. From outside, through the side windows, we can just see the shapes of the family inside: a small head behind the wheel, the mom in the passenger seat and the dad&#x27;s head poking up unusually high from the rear seat behind the driver. The driver&#x27;s door is still open.</p>
<p style="margin:0 0 10px">From 4.5 to 5.0 seconds: The son reaches out and pulls the driver&#x27;s door closed with both hands; it closes with a firm thud. The car sits still on the driveway in the sunlight. For a moment nothing moves except the leaves on the young tree.</p>
<p style="margin:0 0 10px">From 5.0 to 5.5 seconds: Hold on the outside of the car. A small bird lands on the lawn and hops away. The camera stays perfectly still. This is the end of the outside part.</p>
<p style="margin:0 0 10px">From 5.5 to 6.0 seconds: Hard cut to inside the car. The camera is now in the front passenger area, looking toward the driver&#x27;s seat. The son sits behind the steering wheel, both hands on the wheel at ten and two, his feet dangling far above the pedals. Behind him, through the gap between the seats, the dad is visible squeezed into the baby seat.</p>
<p style="margin:0 0 10px">From 6.0 to 6.6 seconds: The son slowly turns his head toward the camera, then back to the wheel, then to the camera again. He raises his eyebrows and his mouth falls slightly open. In a small, uncertain child&#x27;s voice he says: &quot;Wait... am I driving?&quot;</p>
<p style="margin:0 0 10px">From 6.6 to 7.0 seconds: Quick pan to the left and slightly back, moving from the son toward the rear seat behind the driver. The movement is fast but smooth, with a little natural motion blur.</p>
<p style="margin:0 0 10px">From 7.0 to 7.5 seconds: The camera settles on the dad in the baby car seat. He sits curled up with his knees almost at his chin, the side wings of the seat pressing into his shoulders, his olive jacket crumpled. The light blue pacifier is in his mouth. He looks straight into the lens with a completely calm, serious face.</p>
<p style="margin:0 0 10px">From 7.5 to 8.0 seconds: The dad sucks on the pacifier twice, then says through it in a short, low, baby-like sound: &quot;Waah?&quot; He blinks once. The shot ends on his calm face.</p>
<p style="margin:0 0 10px">Light and look. Soft, bright morning sunlight comes from the upper left, so the front of the house is evenly lit and the shadows on the driveway are short and slightly soft. Colors stay natural and true to life: the green of the lawn is fresh but not oversaturated, the skin tones are warm and healthy, and the dark gray car keeps clear reflections of the sky and trees on its windows and paint. The image looks like it was filmed on a real camera with a natural lens, with a gentle depth of field where the family is sharp and the far background is only slightly softer. There is no visible grain, no color filter and no stylized look.</p>
<p style="margin:0 0 10px">Sound. Only natural sounds from the scene and the spoken lines. Birds in the trees, a light breeze moving the leaves, footsteps on concrete and grass, the click of each car door handle, the heavier thud of each door closing, the soft rustle of clothes, and the faint sound of a car passing far away on another street. There is no background music, no score, no humming and no sound effects that are not part of the scene.</p>
<p style="margin:0 0 10px">Camera notes. Keep the camera height and lens the same for the whole shot unless a cut is described. Do not add zooms, dolly moves or shakes that are not written here. Keep the horizon level. Keep the whole car inside the frame in the outside shots, with some lawn in front of it and the roof line of the house above it.</p>
<p style="margin:0 0 10px">Performance notes. Everyone moves at a normal real-life speed, not slow motion and not sped up. People keep breathing and blinking, and their clothes move naturally when they walk and sit. Hands touch handles and doors properly; nobody passes through a door or a seat. When a line is spoken, the mouth moves only during the line and closes right after.</p>
<p style="margin:0 0 10px">Consistency notes. The car keeps the same color, shape and position on the driveway from start to finish. The house, trees and neighbor house do not move or change. The light direction stays the same. Nobody new appears in the scene, and nobody disappears unless they get into the car.</p>
<p style="margin:0 0 10px">Things to avoid. No text, captions, logos or watermarks on screen. No extra people walking in the background. No other cars parked in front of the house. No change of weather or time of day. No cartoon look, no 3D render look and no game graphics look. The final result should look like real footage from a family commercial filmed on a real street.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p></div>
      <button class="btn" style="margin-top:6px">▼ 전체 프롬프트 보기</button>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px"><div class="img-ph" style="width:96px;height:96px">참조 1</div><div class="img-ph" style="width:96px;height:96px">참조 2</div><div class="img-ph" style="width:96px;height:96px">참조 3</div><div class="img-ph" style="width:96px;height:96px">참조 4</div><div class="img-ph" style="width:96px;height:96px">참조 5</div><div class="img-ph" style="width:96px;height:96px">참조 6</div><div class="img-ph" style="width:96px;height:96px">참조 7</div><div class="img-ph" style="width:96px;height:96px">참조 8</div></div>
      <div style="display:flex;gap:6px;margin-top:12px"><span class="chip">1080p</span> <span class="chip">0:08</span> <span class="chip">16:9</span></div>
      <p style="margin:12px 0 0">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 함께 있어요</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
  <button class="btn btn-outline">↻ 다시 실행</button>
  <button class="btn">이어서 ▾</button>
  <button class="btn">⧉ 프롬프트 복사</button>
  <button class="btn">🗑 삭제</button>
  <button class="btn">⤴ 프롬프트·참조 가져오기</button>
  <button class="btn">생성 기록 보기 →</button>
</div>
    </div>
  </div>
</div>
<div class="card" style="padding:14px;margin-bottom:16px">
  <div style="display:flex;gap:14px;flex-wrap:wrap">
    <div style="flex:1;min-width:280px"><div class="img-ph" style="aspect-ratio:16/9">영상 · G2 파트2 바깥 4차 (480p 초안)</div></div>
    <div style="flex:1;min-width:280px">
      <div style="display:flex;align-items:center;gap:6px">
        <b style="font-size:15px">G2 파트2 바깥 4차</b><button class="btn">✎</button>
        <span style="flex:1"></span>
        <button class="btn btn-outline">480p 초안</button>
        <button class="btn">1080p 최종</button>
        <button class="btn">＋</button><button class="btn">★</button>
      </div>
      <p class="muted" style="font-size:13px;margin:8px 0">📄 안3가족SUV광고_EP01_S01_C2_1080p_T1.mp4</p>
      <p class="muted" style="font-size:13px;margin:0">Seedance 2.5 · Reference to Video · 10,401자 · 11월 10일 13:51 시작 · 2분 05초</p>
      <div style="margin:8px 0"><button class="btn">A−</button> <span class="muted">12.5px</span> <button class="btn">A+</button></div>
      <div style="max-height:100px;overflow:hidden;font-size:13px;line-height:1.55;color:#cfcfd5"><p style="margin:0 0 10px">Family commercial, everyone in the right seat, 10 seconds, one continuous shot.</p>
<p style="margin:0 0 10px">Setup. 16:9, 10 seconds, real-time speed, one continuous shot with no cuts. References: <span class="chip">@Image1</span> is the house, driveway and car seen from across the street, <span class="chip">@Image2</span> is the dad, <span class="chip">@Image3</span> is the mom, <span class="chip">@Image4</span> is the son, <span class="chip">@Image5</span> is the baby, <span class="chip">@Image6</span> is the baby car seat.</p>
<p style="margin:0 0 10px">Characters. The dad is a man in his early forties with short brown hair, a light stubble and a calm, friendly face. He wears an olive green cotton jacket over a plain white T-shirt, dark blue jeans and white sneakers. The mom is a woman in her late thirties with dark hair tied back in a low ponytail. She wears a cream knit cardigan over a light blue striped shirt, beige trousers, a small brown crossbody bag and white sneakers. The son is about six years old, with short light brown hair. He wears a navy and red windbreaker, beige shorts and navy sneakers. The baby is about nine months old, in a soft yellow one-piece with a small pink hair clip and a light blue pacifier. Keep every face, hairstyle and outfit exactly the same from the first frame to the last frame.</p>
<p style="margin:0 0 10px">Location. A quiet suburban street on a clear Saturday morning in early summer. A modern two-story house with dark gray panel siding, warm wood trim around the windows, a white front door, a few concrete steps and a flat overhang above the entrance. A narrow flower bed runs along the front wall. On the right side of the house there is an open carport, and a dark gray mid-size SUV is parked on the concrete driveway with its nose pointing toward the street. A young tree with a thin trunk stands on the left side of the lawn, and a white neighbor house with a tall green tree is visible on the right. The lawn is freshly cut and bright green. The sky is pale blue with almost no clouds.</p>
<p style="margin:0 0 10px">Action, moment by moment.</p>
<p style="margin:0 0 10px">From 0.0 to 1.0 seconds: The family is already close to the car. The dad stands at the back of the car near the carport, holding the baby upright against his chest with both arms; the baby has the pacifier in her mouth. The mom stands in the middle of the path between the steps and the driveway, in front of the flower bed. The son is right behind her, about seventy centimeters toward the steps. The dad is smiling and relaxed. The camera is placed across the street, at eye level, looking at the front right corner of the car and the house behind it, and it stays completely still for the whole shot.</p>
<p style="margin:0 0 10px">From 1.0 to 2.0 seconds: The mom and the son start walking across the edge of the lawn toward the passenger side of the car. The son walks right next to his mom, holding the strap of her bag. The dad turns and walks around the back of the car toward the driver&#x27;s side, carrying the baby carefully.</p>
<p style="margin:0 0 10px">From 2.0 to 3.0 seconds: The mom reaches the front passenger door, takes the handle with her right hand and opens it. The door swings outward toward the camera, and the open door forms a narrow V-shaped gap with the body of the car. The son stops at the rear passenger door right behind her.</p>
<p style="margin:0 0 10px">From 3.0 to 4.0 seconds: The son opens the rear passenger door himself, pulling it with both hands. He turns sideways and steps into the gap between the door and the car, then climbs up onto the rear seat and sits behind his mom&#x27;s seat. Part of his body is hidden by the door panel and the front seat, but his head and shoulders stay visible through the window.</p>
<p style="margin:0 0 10px">From 4.0 to 5.0 seconds: The mom turns sideways, steps into the gap between her open door and the car, lowers herself into the front passenger seat and pulls her legs in. On the far side of the car, the dad reaches the rear door behind the driver&#x27;s seat and opens it. Only his head and shoulders are visible above the roof line of the car.</p>
<p style="margin:0 0 10px">From 5.0 to 6.0 seconds: The dad leans into the rear door and lowers the baby into the gray car seat behind the driver&#x27;s seat. His upper body disappears for a moment behind the car, then he straightens up again. Inside the car, the front seats hide the baby seat, so the baby is not visible from this angle, which is correct and expected.</p>
<p style="margin:0 0 10px">From 6.0 to 7.0 seconds: The mom pulls her door closed. The son pulls his door closed. Both doors shut with a firm, solid thud one after another. The dad closes the rear door on his side and walks toward the driver&#x27;s door.</p>
<p style="margin:0 0 10px">From 7.0 to 8.5 seconds: The dad opens the driver&#x27;s door. His head and shoulders are visible over the roof as he turns sideways, steps into the gap and lowers himself into the driver&#x27;s seat. Through the windshield we can see him settle in behind the steering wheel.</p>
<p style="margin:0 0 10px">From 8.5 to 10.0 seconds: The dad closes the driver&#x27;s door. Through the windows we can see the whole family seated correctly: dad behind the wheel, mom in the front passenger seat, the son behind his mom. The car sits still in the sunlight. Hold on this calm, finished picture until the end of the shot.</p>
<p style="margin:0 0 10px">Light and look. Soft, bright morning sunlight comes from the upper left, so the front of the house is evenly lit and the shadows on the driveway are short and slightly soft. Colors stay natural and true to life: the green of the lawn is fresh but not oversaturated, the skin tones are warm and healthy, and the dark gray car keeps clear reflections of the sky and trees on its windows and paint. The image looks like it was filmed on a real camera with a natural lens, with a gentle depth of field where the family is sharp and the far background is only slightly softer. There is no visible grain, no color filter and no stylized look.</p>
<p style="margin:0 0 10px">Sound. Only natural sounds from the scene and the spoken lines. Birds in the trees, a light breeze moving the leaves, footsteps on concrete and grass, the click of each car door handle, the heavier thud of each door closing, the soft rustle of clothes, and the faint sound of a car passing far away on another street. There is no background music, no score, no humming and no sound effects that are not part of the scene.</p>
<p style="margin:0 0 10px">Camera notes. Keep the camera height and lens the same for the whole shot unless a cut is described. Do not add zooms, dolly moves or shakes that are not written here. Keep the horizon level. Keep the whole car inside the frame in the outside shots, with some lawn in front of it and the roof line of the house above it.</p>
<p style="margin:0 0 10px">Performance notes. Everyone moves at a normal real-life speed, not slow motion and not sped up. People keep breathing and blinking, and their clothes move naturally when they walk and sit. Hands touch handles and doors properly; nobody passes through a door or a seat. When a line is spoken, the mouth moves only during the line and closes right after.</p>
<p style="margin:0 0 10px">Consistency notes. The car keeps the same color, shape and position on the driveway from start to finish. The house, trees and neighbor house do not move or change. The light direction stays the same. Nobody new appears in the scene, and nobody disappears unless they get into the car.</p>
<p style="margin:0 0 10px">Things to avoid. No text, captions, logos or watermarks on screen. No extra people walking in the background. No other cars parked in front of the house. No change of weather or time of day. No cartoon look, no 3D render look and no game graphics look. The final result should look like real footage from a family commercial filmed on a real street.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p></div>
      <button class="btn" style="margin-top:6px">▼ 전체 프롬프트 보기</button>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px"><div class="img-ph" style="width:96px;height:96px">참조 1</div><div class="img-ph" style="width:96px;height:96px">참조 2</div><div class="img-ph" style="width:96px;height:96px">참조 3</div><div class="img-ph" style="width:96px;height:96px">참조 4</div><div class="img-ph" style="width:96px;height:96px">참조 5</div><div class="img-ph" style="width:96px;height:96px">참조 6</div></div>
      <div style="display:flex;gap:6px;margin-top:12px"><span class="chip">480p</span> <span class="chip">0:10</span> <span class="chip">16:9</span></div>
      <p style="margin:12px 0 0">✓ 초안을 확인한 뒤 같은 설정으로 1080p 최종을 만들었어요 — 두 버전이 이 카드에 함께 있어요</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
  <button class="btn btn-outline">↻ 다시 실행</button>
  <button class="btn">이어서 ▾</button>
  <button class="btn">⧉ 프롬프트 복사</button>
  <button class="btn">🗑 삭제</button>
  <button class="btn">⤴ 프롬프트·참조 가져오기</button>
  <button class="btn">생성 기록 보기 →</button>
</div>
    </div>
  </div>
</div>
<div class="card" style="padding:14px;margin-bottom:16px">
  <div style="display:flex;gap:14px;flex-wrap:wrap">
    <div style="flex:1;min-width:280px"><div class="img-ph" style="aspect-ratio:16/9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px">
      <b>⚠ 생성 실패 · 서버 오류</b>
      <span>실패 → 돌려주는 중 → 돌려받음 · ○○ 크레딧</span>
      <span>사용 내역에 + 로 남아요</span>
      <button class="btn btn-outline">↻ 다시 실행</button>
      <button class="btn">다른 모델로 시도 (Kling 4.0)</button>
    </div></div>
    <div style="flex:1;min-width:280px">
      <div style="display:flex;align-items:center;gap:6px">
        <b style="font-size:15px">G3 파트2 실내 1차</b><button class="btn">✎</button>
        <span style="flex:1"></span>
        <button class="btn btn-outline">480p 초안</button>
        <button class="btn">1080p 최종</button>
        <button class="btn">＋</button><button class="btn">★</button>
      </div>
      <p class="muted" style="font-size:13px;margin:8px 0">📄 안3가족SUV광고_EP01_S01_C5_Draft_T1.mp4</p>
      <p class="muted" style="font-size:13px;margin:0">Seedance 2.5 · Reference to Video · 10,207자 · 11월 10일 14:11 시작 · 실패</p>
      <div style="margin:8px 0"><button class="btn">A−</button> <span class="muted">12.5px</span> <button class="btn">A+</button></div>
      <div style="max-height:100px;overflow:hidden;font-size:13px;line-height:1.55;color:#cfcfd5"><p style="margin:0 0 10px">Family commercial, happy ending inside the car, 5 seconds, one continuous shot.</p>
<p style="margin:0 0 10px">Setup. 16:9, 5 seconds, real-time speed, one continuous shot. References: <span class="chip">@Image1</span> is the full car interior seen from the dashboard looking back, <span class="chip">@Image2</span> is the dad, <span class="chip">@Image3</span> is the mom, <span class="chip">@Image4</span> is the son, <span class="chip">@Image5</span> is the baby, <span class="chip">@Image6</span> is the baby car seat.</p>
<p style="margin:0 0 10px">Characters. The dad is a man in his early forties with short brown hair, a light stubble and a calm, friendly face. He wears an olive green cotton jacket over a plain white T-shirt, dark blue jeans and white sneakers. The mom is a woman in her late thirties with dark hair tied back in a low ponytail. She wears a cream knit cardigan over a light blue striped shirt, beige trousers, a small brown crossbody bag and white sneakers. The son is about six years old, with short light brown hair. He wears a navy and red windbreaker, beige shorts and navy sneakers. The baby is about nine months old, in a soft yellow one-piece with a small pink hair clip and a light blue pacifier. Keep every face, hairstyle and outfit exactly the same from the first frame to the last frame.</p>
<p style="margin:0 0 10px">Location. A quiet suburban street on a clear Saturday morning in early summer. A modern two-story house with dark gray panel siding, warm wood trim around the windows, a white front door, a few concrete steps and a flat overhang above the entrance. A narrow flower bed runs along the front wall. On the right side of the house there is an open carport, and a dark gray mid-size SUV is parked on the concrete driveway with its nose pointing toward the street. A young tree with a thin trunk stands on the left side of the lawn, and a white neighbor house with a tall green tree is visible on the right. The lawn is freshly cut and bright green. The sky is pale blue with almost no clouds.</p>
<p style="margin:0 0 10px">Action, moment by moment.</p>
<p style="margin:0 0 10px">From 0.0 to 1.0 seconds: Inside the car. The camera sits on the dashboard in the middle, looking back toward the whole cabin. The dad is in the driver&#x27;s seat on the left side of the frame, the mom in the front passenger seat on the right side. Behind the mom, the son sits in the rear seat. Behind the dad, the baby sits in a gray car seat. All four doors are closed. Soft morning light comes through the side windows and the rear window, where the front of the house and the lawn are visible.</p>
<p style="margin:0 0 10px">From 1.0 to 2.0 seconds: The dad looks over his right shoulder toward the back seat and smiles. The mom turns to look at the baby and laughs softly. The son wiggles in his seat with excitement.</p>
<p style="margin:0 0 10px">From 2.0 to 3.0 seconds: The son raises both arms high above his head and shouts happily: &quot;Let&#x27;s go!&quot; The mom laughs and claps once. The baby waves her small hand, the pacifier still in her mouth.</p>
<p style="margin:0 0 10px">From 3.0 to 4.0 seconds: The dad turns back to face forward, puts both hands on the steering wheel and nods with a satisfied smile. The mom fastens her seat belt with a click.</p>
<p style="margin:0 0 10px">From 4.0 to 5.0 seconds: Everyone settles. The family looks happy and relaxed. The light through the windows shifts very slightly as a leaf shadow moves across the glass. Hold on this warm picture until the end.</p>
<p style="margin:0 0 10px">Light and look. Soft, bright morning sunlight comes from the upper left, so the front of the house is evenly lit and the shadows on the driveway are short and slightly soft. Colors stay natural and true to life: the green of the lawn is fresh but not oversaturated, the skin tones are warm and healthy, and the dark gray car keeps clear reflections of the sky and trees on its windows and paint. The image looks like it was filmed on a real camera with a natural lens, with a gentle depth of field where the family is sharp and the far background is only slightly softer. There is no visible grain, no color filter and no stylized look.</p>
<p style="margin:0 0 10px">Sound. Only natural sounds from the scene and the spoken lines. Birds in the trees, a light breeze moving the leaves, footsteps on concrete and grass, the click of each car door handle, the heavier thud of each door closing, the soft rustle of clothes, and the faint sound of a car passing far away on another street. There is no background music, no score, no humming and no sound effects that are not part of the scene.</p>
<p style="margin:0 0 10px">Camera notes. Keep the camera height and lens the same for the whole shot unless a cut is described. Do not add zooms, dolly moves or shakes that are not written here. Keep the horizon level. Keep the whole car inside the frame in the outside shots, with some lawn in front of it and the roof line of the house above it.</p>
<p style="margin:0 0 10px">Performance notes. Everyone moves at a normal real-life speed, not slow motion and not sped up. People keep breathing and blinking, and their clothes move naturally when they walk and sit. Hands touch handles and doors properly; nobody passes through a door or a seat. When a line is spoken, the mouth moves only during the line and closes right after.</p>
<p style="margin:0 0 10px">Consistency notes. The car keeps the same color, shape and position on the driveway from start to finish. The house, trees and neighbor house do not move or change. The light direction stays the same. Nobody new appears in the scene, and nobody disappears unless they get into the car.</p>
<p style="margin:0 0 10px">Things to avoid. No text, captions, logos or watermarks on screen. No extra people walking in the background. No other cars parked in front of the house. No change of weather or time of day. No cartoon look, no 3D render look and no game graphics look. The final result should look like real footage from a family commercial filmed on a real street.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p></div>
      <button class="btn" style="margin-top:6px">▼ 전체 프롬프트 보기</button>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px"><div class="img-ph" style="width:96px;height:96px">참조 1</div><div class="img-ph" style="width:96px;height:96px">참조 2</div><div class="img-ph" style="width:96px;height:96px">참조 3</div><div class="img-ph" style="width:96px;height:96px">참조 4</div></div>
      <div style="display:flex;gap:6px;margin-top:12px"><span class="chip">480p</span> <span class="chip">0:05</span> <span class="chip">16:9</span></div>
      
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
  <button class="btn btn-outline">↻ 다시 실행</button>
  <button class="btn">이어서 ▾</button>
  <button class="btn">⧉ 프롬프트 복사</button>
  <button class="btn">🗑 삭제</button>
  <button class="btn">⤴ 프롬프트·참조 가져오기</button>
  <button class="btn">생성 기록 보기 →</button>
</div>
    </div>
  </div>
</div>
<div class="card" style="padding:14px;margin-bottom:16px">
  <div style="display:flex;gap:14px;flex-wrap:wrap">
    <div style="flex:1;min-width:280px"><div class="img-ph" style="aspect-ratio:16/9">영상 · G3 파트2 실내 (480p 초안)</div></div>
    <div style="flex:1;min-width:280px">
      <div style="display:flex;align-items:center;gap:6px">
        <b style="font-size:15px">G3 파트2 실내</b><button class="btn">✎</button>
        <span style="flex:1"></span>
        <button class="btn btn-outline">480p 초안</button>
        <button class="btn">1080p 최종</button>
        <button class="btn">＋</button><button class="btn">★</button>
      </div>
      <p class="muted" style="font-size:13px;margin:8px 0">📄 안3가족SUV광고_EP01_S01_C5_Draft_T2.mp4</p>
      <p class="muted" style="font-size:13px;margin:0">Seedance 2.5 · Reference to Video · 10,207자 · 11월 10일 14:20 시작 · 1분 12초</p>
      <div style="margin:8px 0"><button class="btn">A−</button> <span class="muted">12.5px</span> <button class="btn">A+</button></div>
      <div style="max-height:100px;overflow:hidden;font-size:13px;line-height:1.55;color:#cfcfd5"><p style="margin:0 0 10px">Family commercial, happy ending inside the car, 5 seconds, one continuous shot.</p>
<p style="margin:0 0 10px">Setup. 16:9, 5 seconds, real-time speed, one continuous shot. References: <span class="chip">@Image1</span> is the full car interior seen from the dashboard looking back, <span class="chip">@Image2</span> is the dad, <span class="chip">@Image3</span> is the mom, <span class="chip">@Image4</span> is the son, <span class="chip">@Image5</span> is the baby, <span class="chip">@Image6</span> is the baby car seat.</p>
<p style="margin:0 0 10px">Characters. The dad is a man in his early forties with short brown hair, a light stubble and a calm, friendly face. He wears an olive green cotton jacket over a plain white T-shirt, dark blue jeans and white sneakers. The mom is a woman in her late thirties with dark hair tied back in a low ponytail. She wears a cream knit cardigan over a light blue striped shirt, beige trousers, a small brown crossbody bag and white sneakers. The son is about six years old, with short light brown hair. He wears a navy and red windbreaker, beige shorts and navy sneakers. The baby is about nine months old, in a soft yellow one-piece with a small pink hair clip and a light blue pacifier. Keep every face, hairstyle and outfit exactly the same from the first frame to the last frame.</p>
<p style="margin:0 0 10px">Location. A quiet suburban street on a clear Saturday morning in early summer. A modern two-story house with dark gray panel siding, warm wood trim around the windows, a white front door, a few concrete steps and a flat overhang above the entrance. A narrow flower bed runs along the front wall. On the right side of the house there is an open carport, and a dark gray mid-size SUV is parked on the concrete driveway with its nose pointing toward the street. A young tree with a thin trunk stands on the left side of the lawn, and a white neighbor house with a tall green tree is visible on the right. The lawn is freshly cut and bright green. The sky is pale blue with almost no clouds.</p>
<p style="margin:0 0 10px">Action, moment by moment.</p>
<p style="margin:0 0 10px">From 0.0 to 1.0 seconds: Inside the car. The camera sits on the dashboard in the middle, looking back toward the whole cabin. The dad is in the driver&#x27;s seat on the left side of the frame, the mom in the front passenger seat on the right side. Behind the mom, the son sits in the rear seat. Behind the dad, the baby sits in a gray car seat. All four doors are closed. Soft morning light comes through the side windows and the rear window, where the front of the house and the lawn are visible.</p>
<p style="margin:0 0 10px">From 1.0 to 2.0 seconds: The dad looks over his right shoulder toward the back seat and smiles. The mom turns to look at the baby and laughs softly. The son wiggles in his seat with excitement.</p>
<p style="margin:0 0 10px">From 2.0 to 3.0 seconds: The son raises both arms high above his head and shouts happily: &quot;Let&#x27;s go!&quot; The mom laughs and claps once. The baby waves her small hand, the pacifier still in her mouth.</p>
<p style="margin:0 0 10px">From 3.0 to 4.0 seconds: The dad turns back to face forward, puts both hands on the steering wheel and nods with a satisfied smile. The mom fastens her seat belt with a click.</p>
<p style="margin:0 0 10px">From 4.0 to 5.0 seconds: Everyone settles. The family looks happy and relaxed. The light through the windows shifts very slightly as a leaf shadow moves across the glass. Hold on this warm picture until the end.</p>
<p style="margin:0 0 10px">Light and look. Soft, bright morning sunlight comes from the upper left, so the front of the house is evenly lit and the shadows on the driveway are short and slightly soft. Colors stay natural and true to life: the green of the lawn is fresh but not oversaturated, the skin tones are warm and healthy, and the dark gray car keeps clear reflections of the sky and trees on its windows and paint. The image looks like it was filmed on a real camera with a natural lens, with a gentle depth of field where the family is sharp and the far background is only slightly softer. There is no visible grain, no color filter and no stylized look.</p>
<p style="margin:0 0 10px">Sound. Only natural sounds from the scene and the spoken lines. Birds in the trees, a light breeze moving the leaves, footsteps on concrete and grass, the click of each car door handle, the heavier thud of each door closing, the soft rustle of clothes, and the faint sound of a car passing far away on another street. There is no background music, no score, no humming and no sound effects that are not part of the scene.</p>
<p style="margin:0 0 10px">Camera notes. Keep the camera height and lens the same for the whole shot unless a cut is described. Do not add zooms, dolly moves or shakes that are not written here. Keep the horizon level. Keep the whole car inside the frame in the outside shots, with some lawn in front of it and the roof line of the house above it.</p>
<p style="margin:0 0 10px">Performance notes. Everyone moves at a normal real-life speed, not slow motion and not sped up. People keep breathing and blinking, and their clothes move naturally when they walk and sit. Hands touch handles and doors properly; nobody passes through a door or a seat. When a line is spoken, the mouth moves only during the line and closes right after.</p>
<p style="margin:0 0 10px">Consistency notes. The car keeps the same color, shape and position on the driveway from start to finish. The house, trees and neighbor house do not move or change. The light direction stays the same. Nobody new appears in the scene, and nobody disappears unless they get into the car.</p>
<p style="margin:0 0 10px">Things to avoid. No text, captions, logos or watermarks on screen. No extra people walking in the background. No other cars parked in front of the house. No change of weather or time of day. No cartoon look, no 3D render look and no game graphics look. The final result should look like real footage from a family commercial filmed on a real street.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p></div>
      <button class="btn" style="margin-top:6px">▼ 전체 프롬프트 보기</button>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px"><div class="img-ph" style="width:96px;height:96px">참조 1</div><div class="img-ph" style="width:96px;height:96px">참조 2</div><div class="img-ph" style="width:96px;height:96px">참조 3</div><div class="img-ph" style="width:96px;height:96px">참조 4</div><div class="img-ph" style="width:96px;height:96px">참조 5</div><div class="img-ph" style="width:96px;height:96px">참조 6</div></div>
      <div style="display:flex;gap:6px;margin-top:12px"><span class="chip">480p</span> <span class="chip">0:05</span> <span class="chip">16:9</span></div>
      <div class="card" style="margin-top:12px;padding:12px">
      <button class="btn btn-yellow">1080p 최종 만들기 · ○○ 크레딧</button>
      <p style="margin:8px 0 0">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p>
      <p style="margin:8px 0 0"><span class="chip">1080p 전환 가능 · D-11</span></p>
      <p class="muted" style="margin:8px 0 0">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p>
    </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
  <button class="btn btn-outline">↻ 다시 실행</button>
  <button class="btn">이어서 ▾</button>
  <button class="btn">⧉ 프롬프트 복사</button>
  <button class="btn">🗑 삭제</button>
  <button class="btn">⤴ 프롬프트·참조 가져오기</button>
  <button class="btn">생성 기록 보기 →</button>
</div>
    </div>
  </div>
</div>
<div class="card" style="padding:14px;margin-bottom:16px">
  <div style="display:flex;gap:14px;flex-wrap:wrap">
    <div style="flex:1;min-width:280px"><div class="img-ph" style="aspect-ratio:16/9">영상 · G2 파트2 바깥 3차 (480p 초안)</div></div>
    <div style="flex:1;min-width:280px">
      <div style="display:flex;align-items:center;gap:6px">
        <b style="font-size:15px">G2 파트2 바깥 3차</b><button class="btn">✎</button>
        <span style="flex:1"></span>
        <button class="btn btn-outline">480p 초안</button>
        <button class="btn">1080p 최종</button>
        <button class="btn">＋</button><button class="btn">★</button>
      </div>
      <p class="muted" style="font-size:13px;margin:8px 0">📄 안3가족SUV광고_EP01_S01_C2_Draft_T2.mp4</p>
      <p class="muted" style="font-size:13px;margin:0">Seedance 2.5 · Reference to Video · 10,401자 · 11월 9일 13:51 시작 · 2분 05초</p>
      <div style="margin:8px 0"><button class="btn">A−</button> <span class="muted">12.5px</span> <button class="btn">A+</button></div>
      <div style="max-height:100px;overflow:hidden;font-size:13px;line-height:1.55;color:#cfcfd5"><p style="margin:0 0 10px">Family commercial, everyone in the right seat, 10 seconds, one continuous shot.</p>
<p style="margin:0 0 10px">Setup. 16:9, 10 seconds, real-time speed, one continuous shot with no cuts. References: <span class="chip">@Image1</span> is the house, driveway and car seen from across the street, <span class="chip">@Image2</span> is the dad, <span class="chip">@Image3</span> is the mom, <span class="chip">@Image4</span> is the son, <span class="chip">@Image5</span> is the baby, <span class="chip">@Image6</span> is the baby car seat.</p>
<p style="margin:0 0 10px">Characters. The dad is a man in his early forties with short brown hair, a light stubble and a calm, friendly face. He wears an olive green cotton jacket over a plain white T-shirt, dark blue jeans and white sneakers. The mom is a woman in her late thirties with dark hair tied back in a low ponytail. She wears a cream knit cardigan over a light blue striped shirt, beige trousers, a small brown crossbody bag and white sneakers. The son is about six years old, with short light brown hair. He wears a navy and red windbreaker, beige shorts and navy sneakers. The baby is about nine months old, in a soft yellow one-piece with a small pink hair clip and a light blue pacifier. Keep every face, hairstyle and outfit exactly the same from the first frame to the last frame.</p>
<p style="margin:0 0 10px">Location. A quiet suburban street on a clear Saturday morning in early summer. A modern two-story house with dark gray panel siding, warm wood trim around the windows, a white front door, a few concrete steps and a flat overhang above the entrance. A narrow flower bed runs along the front wall. On the right side of the house there is an open carport, and a dark gray mid-size SUV is parked on the concrete driveway with its nose pointing toward the street. A young tree with a thin trunk stands on the left side of the lawn, and a white neighbor house with a tall green tree is visible on the right. The lawn is freshly cut and bright green. The sky is pale blue with almost no clouds.</p>
<p style="margin:0 0 10px">Action, moment by moment.</p>
<p style="margin:0 0 10px">From 0.0 to 1.0 seconds: The family is already close to the car. The dad stands at the back of the car near the carport, holding the baby upright against his chest with both arms; the baby has the pacifier in her mouth. The mom stands in the middle of the path between the steps and the driveway, in front of the flower bed. The son is right behind her, about seventy centimeters toward the steps. The dad is smiling and relaxed. The camera is placed across the street, at eye level, looking at the front right corner of the car and the house behind it, and it stays completely still for the whole shot.</p>
<p style="margin:0 0 10px">From 1.0 to 2.0 seconds: The mom and the son start walking across the edge of the lawn toward the passenger side of the car. The son walks right next to his mom, holding the strap of her bag. The dad turns and walks around the back of the car toward the driver&#x27;s side, carrying the baby carefully.</p>
<p style="margin:0 0 10px">From 2.0 to 3.0 seconds: The mom reaches the front passenger door, takes the handle with her right hand and opens it. The door swings outward toward the camera, and the open door forms a narrow V-shaped gap with the body of the car. The son stops at the rear passenger door right behind her.</p>
<p style="margin:0 0 10px">From 3.0 to 4.0 seconds: The son opens the rear passenger door himself, pulling it with both hands. He turns sideways and steps into the gap between the door and the car, then climbs up onto the rear seat and sits behind his mom&#x27;s seat. Part of his body is hidden by the door panel and the front seat, but his head and shoulders stay visible through the window.</p>
<p style="margin:0 0 10px">From 4.0 to 5.0 seconds: The mom turns sideways, steps into the gap between her open door and the car, lowers herself into the front passenger seat and pulls her legs in. On the far side of the car, the dad reaches the rear door behind the driver&#x27;s seat and opens it. Only his head and shoulders are visible above the roof line of the car.</p>
<p style="margin:0 0 10px">From 5.0 to 6.0 seconds: The dad leans into the rear door and lowers the baby into the gray car seat behind the driver&#x27;s seat. His upper body disappears for a moment behind the car, then he straightens up again. Inside the car, the front seats hide the baby seat, so the baby is not visible from this angle, which is correct and expected.</p>
<p style="margin:0 0 10px">From 6.0 to 7.0 seconds: The mom pulls her door closed. The son pulls his door closed. Both doors shut with a firm, solid thud one after another. The dad closes the rear door on his side and walks toward the driver&#x27;s door.</p>
<p style="margin:0 0 10px">From 7.0 to 8.5 seconds: The dad opens the driver&#x27;s door. His head and shoulders are visible over the roof as he turns sideways, steps into the gap and lowers himself into the driver&#x27;s seat. Through the windshield we can see him settle in behind the steering wheel.</p>
<p style="margin:0 0 10px">From 8.5 to 10.0 seconds: The dad closes the driver&#x27;s door. Through the windows we can see the whole family seated correctly: dad behind the wheel, mom in the front passenger seat, the son behind his mom. The car sits still in the sunlight. Hold on this calm, finished picture until the end of the shot.</p>
<p style="margin:0 0 10px">Light and look. Soft, bright morning sunlight comes from the upper left, so the front of the house is evenly lit and the shadows on the driveway are short and slightly soft. Colors stay natural and true to life: the green of the lawn is fresh but not oversaturated, the skin tones are warm and healthy, and the dark gray car keeps clear reflections of the sky and trees on its windows and paint. The image looks like it was filmed on a real camera with a natural lens, with a gentle depth of field where the family is sharp and the far background is only slightly softer. There is no visible grain, no color filter and no stylized look.</p>
<p style="margin:0 0 10px">Sound. Only natural sounds from the scene and the spoken lines. Birds in the trees, a light breeze moving the leaves, footsteps on concrete and grass, the click of each car door handle, the heavier thud of each door closing, the soft rustle of clothes, and the faint sound of a car passing far away on another street. There is no background music, no score, no humming and no sound effects that are not part of the scene.</p>
<p style="margin:0 0 10px">Camera notes. Keep the camera height and lens the same for the whole shot unless a cut is described. Do not add zooms, dolly moves or shakes that are not written here. Keep the horizon level. Keep the whole car inside the frame in the outside shots, with some lawn in front of it and the roof line of the house above it.</p>
<p style="margin:0 0 10px">Performance notes. Everyone moves at a normal real-life speed, not slow motion and not sped up. People keep breathing and blinking, and their clothes move naturally when they walk and sit. Hands touch handles and doors properly; nobody passes through a door or a seat. When a line is spoken, the mouth moves only during the line and closes right after.</p>
<p style="margin:0 0 10px">Consistency notes. The car keeps the same color, shape and position on the driveway from start to finish. The house, trees and neighbor house do not move or change. The light direction stays the same. Nobody new appears in the scene, and nobody disappears unless they get into the car.</p>
<p style="margin:0 0 10px">Things to avoid. No text, captions, logos or watermarks on screen. No extra people walking in the background. No other cars parked in front of the house. No change of weather or time of day. No cartoon look, no 3D render look and no game graphics look. The final result should look like real footage from a family commercial filmed on a real street.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p>
<p style="margin:0 0 10px">Alternate take note. If the first take feels rushed, keep exactly the same blocking, positions and timing, but let each movement breathe a little more inside its time window: start each action a fraction later, finish it cleanly, and hold the final picture for the last moment. Keep the same faces, outfits, car, house, light and sound. Do not add new actions, new people or new camera moves.</p></div>
      <button class="btn" style="margin-top:6px">▼ 전체 프롬프트 보기</button>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px"><div class="img-ph" style="width:96px;height:96px">참조 1</div><div class="img-ph" style="width:96px;height:96px">참조 2</div><div class="img-ph" style="width:96px;height:96px">참조 3</div><div class="img-ph" style="width:96px;height:96px">참조 4</div><div class="img-ph" style="width:96px;height:96px">참조 5</div></div>
      <div style="display:flex;gap:6px;margin-top:12px"><span class="chip">480p</span> <span class="chip">0:10</span> <span class="chip">16:9</span></div>
      <div class="card" style="margin-top:12px;padding:12px">
      <button class="btn btn-yellow">1080p 최종 만들기 · ○○ 크레딧</button>
      <p style="margin:8px 0 0">초안이 마음에 들면 같은 프롬프트·레퍼런스·시드로 고화질만 다시 뽑습니다</p>
      <p style="margin:8px 0 0"><span class="chip">1080p 전환 가능 · D-10</span></p>
      <p class="muted" style="margin:8px 0 0">기한이 지나면 1080p로 바꿀 수 없고, 480p 초안은 그대로 남아요</p>
    </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
  <button class="btn btn-outline">↻ 다시 실행</button>
  <button class="btn">이어서 ▾</button>
  <button class="btn">⧉ 프롬프트 복사</button>
  <button class="btn">🗑 삭제</button>
  <button class="btn">⤴ 프롬프트·참조 가져오기</button>
  <button class="btn">생성 기록 보기 →</button>
</div>
    </div>
  </div>
</div>
</div></div>
    
<div style="position:absolute;left:170px;top:122px;width:360px;background:#17171b;border:1px solid #3a3a42;border-radius:16px;box-shadow:0 18px 25px rgba(0,0,0,.8);padding:14px 16px 12px;z-index:5;color:#eee">
  <div style="display:flex;align-items:center;gap:8px">
    <span style="font-size:22px">✅</span>
    <span style="flex:1"></span>
    <button class="btn" style="color:#888">✕</button>
  </div>
  <div style="font-size:17px;font-weight:900;color:#fff;padding-top:8px">생성 전 점검</div>
  <p style="color:#cfcfd5;font-size:14px;line-height:1.6;margin:8px 0 0">생성을 막는 이유가 한 줄씩 나오고, 옆 버튼으로 그 자리에 바로 가서 고쳐요. 길이·필수 사진·업로드 중·@참조 꺼짐·보관 한도·HEIC 사진·크레딧 부족·조직 결제 보류를 모두 여기서 알려 줘요.</p>
  <div style="background:#2a2a30;border-radius:99px;height:4px;margin-top:12px;overflow:hidden">
    <div style="background:#FDCB1D;height:4px;width:58%"></div>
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
