<!-- 04 PC · 공통 메뉴(스튜디오 ▾ 열림) — source: parts/screens-01-05.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="screen-04" class="screen" data-title="04 PC · 공통 메뉴(스튜디오 ▾ 열림)" style="background:#0e0e0f;color:#ececee;max-width:1280px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
<header style="display:flex;align-items:center;gap:6px;padding:12px 20px;border-bottom:1px solid #1a1a1c;position:relative">
<div class="img-ph" style="width:113px;height:24px;flex:none">Xconda 로고</div>
<button class="btn" style="color:#d7d7da"><span style="color:#FDCB1D">&#8226;</span> 스튜디오 &#9662;</button>
<button class="btn" style="color:#d7d7da">이미지 &#9662;</button>
<button class="btn" style="color:#d7d7da">영상 &#9662;</button>
<button class="btn" style="color:#d7d7da">오디오</button>
<button class="btn" style="color:#d7d7da">커뮤니티</button>
<button class="btn" style="color:#FDCB1D">AI에게 물어보기</button>
<span style="flex:1"></span>
<button class="btn btn-outline" style="border-radius:999px">&#129517; 페이지 네비게이션</button>
<button class="btn btn-outline">&#127760; KO</button>
<button class="btn btn-outline" style="border:1px solid #FDCB1D;color:#FDCB1D;border-radius:999px">프로젝트 <span style="background:#FDCB1D;color:#1c1500;border-radius:4px;padding:0 4px;font-size:11px">29</span></button>
<button class="btn btn-outline" style="position:relative">새 소식 <span style="position:absolute;top:4px;right:6px;width:7px;height:7px;border-radius:50%;background:#FDCB1D;display:inline-block"></span></button>
<span style="background:#FDCB1D;color:#1c1500;border-radius:999px;padding:7px 14px;font-weight:900;font-size:14px;white-space:nowrap">&#10022; 52,587</span>
<button class="btn" style="width:34px;height:34px;border-radius:50%;background:#e8e8ea;color:#111111;font-weight:900;padding:0;justify-content:center" aria-label="계정 메뉴">J</button>
<div style="position:absolute;top:52px;left:150px;width:500px;background:#161618;border:1px solid #2a2a2e;border-radius:12px;padding:9px;z-index:10;display:flex;gap:8px">
<div style="flex:1">
<p class="muted" style="font-size:12px;margin:4px 10px 6px">시작</p>
<button class="btn" style="width:100%;justify-content:flex-start;text-align:left;padding:10px">어떻게 시작할까요?<br><span class="muted" style="font-size:12px;font-weight:400">대본·동선·공간 중 어디서 시작할지 골라요</span></button>
<p class="muted" style="font-size:12px;margin:12px 10px 6px">인물·공간 준비</p>
<button class="btn" style="width:100%;justify-content:flex-start;text-align:left;padding:10px">Turn <span class="chip">신규</span><br><span class="muted" style="font-size:12px;font-weight:400">360&deg; 공간 &rarr; 에셋</span></button>
</div>
<div style="flex:1">
<p class="muted" style="font-size:12px;margin:4px 10px 6px">연출 — 둘 중 하나를 골라요</p>
<button class="btn" style="width:100%;justify-content:flex-start;text-align:left;padding:10px">Flex Board<br><span class="muted" style="font-size:12px;font-weight:400">대본 &rarr; 컷 &rarr; 영상</span></button>
<button class="btn" style="width:100%;justify-content:flex-start;text-align:left;padding:10px">Blocking Board<br><span class="muted" style="font-size:12px;font-weight:400">동선·카메라 &rarr; 영상</span></button>
</div>
</div>
</header>
<div style="display:flex;align-items:stretch">
<nav style="width:206px;flex:none;padding:12px 10px;display:flex;flex-direction:column;gap:2px;border-right:1px solid #1a1a1c">
<input type="search" placeholder="메뉴 찾기" aria-label="메뉴 찾기" style="background:#16161a;color:#ececee;border:1px solid #2a2a2e;border-radius:7px;padding:7px 11px;font-size:13px;margin-bottom:10px">
<p class="muted" style="font-size:12px;margin:8px 8px 2px">홈</p>
<button class="btn" style="justify-content:flex-start;background:#26262a;width:100%">홈</button>
<button class="btn" style="justify-content:flex-start;width:100%">프로젝트 <span class="muted" style="margin-left:auto">29</span></button>
<p class="muted" style="font-size:12px;margin:14px 8px 2px">스튜디오</p>
<button class="btn" style="justify-content:flex-start;width:100%">어떻게 시작할까요?</button>
<p class="muted" style="font-size:12px;margin:10px 8px 2px">인물·공간 준비</p>
<button class="btn" style="justify-content:flex-start;width:100%">Turn</button>
<p class="muted" style="font-size:12px;margin:10px 8px 2px">연출 — 둘 중 하나</p>
<button class="btn" style="justify-content:flex-start;width:100%">Flex Board</button>
<button class="btn" style="justify-content:flex-start;width:100%">Blocking Board</button>
<p class="muted" style="font-size:12px;margin:14px 8px 2px">이미지</p>
<button class="btn" style="justify-content:flex-start;width:100%">이미지 생성</button>
<button class="btn" style="justify-content:flex-start;width:100%">이미지 업스케일</button>
<button class="btn" style="justify-content:flex-start;width:100%">배경 지우기</button>
<button class="btn" style="justify-content:flex-start;width:100%">옷 바꾸기</button>
<p class="muted" style="font-size:12px;margin:14px 8px 2px">영상</p>
<button class="btn" style="justify-content:flex-start;width:100%">영상 생성</button>
<button class="btn" style="justify-content:flex-start;width:100%">립싱크</button>
<p class="muted" style="font-size:12px;margin:14px 8px 2px">오디오 · 커뮤니티</p>
<button class="btn" style="justify-content:flex-start;width:100%">오디오</button>
<button class="btn" style="justify-content:flex-start;width:100%">커뮤니티</button>
<button class="btn" style="justify-content:flex-start;width:100%">전체 도구 보기</button>
<span style="flex:1"></span>
<button class="btn" style="justify-content:flex-start;width:100%">&laquo; 메뉴 접기</button>
</nav>
<main style="flex:1;min-width:0;padding:24px 57px 80px">
<div style="display:flex;align-items:center;gap:12px">
<h1 style="font-size:24px;font-weight:900;margin:0;letter-spacing:-0.5px">무엇을 만들까요?</h1>
<button class="btn btn-outline" style="border:1px solid #FDCB1D;color:#FDCB1D;border-radius:999px;background:rgba(253,203,29,0.1)">&#9654; 사용법 따라 하기</button>
</div>
<p style="color:#9a9aa2;font-size:14px;margin:8px 0 18px">스튜디오 도구는 모두 프로젝트의 같은 인물·배경을 씁니다.</p>
<div style="display:flex;gap:14px">
<button class="card" style="flex:1;text-align:left;padding:18px;background:#161618;color:#ececee">
<span class="muted" style="font-size:12px">01 · 스토리보드</span>
<span style="display:block;font-size:20px;font-weight:700;margin:6px 0">Flex Board</span>
<span class="muted" style="font-size:13px">시나리오를 컷으로 나누고 컷마다 고칩니다.</span>
</button>
<button class="card" style="flex:1;text-align:left;padding:18px;background:#161618;color:#ececee">
<span class="muted" style="font-size:12px">02 · 3D 리허설</span>
<span style="display:block;font-size:20px;font-weight:700;margin:6px 0">Blocking Board</span>
<span class="muted" style="font-size:13px">GPU·블렌더 없이 동선과 카메라를 미리 봅니다.</span>
</button>
<button class="card" style="flex:1;text-align:left;padding:18px;background:#161618;color:#ececee">
<span class="muted" style="font-size:12px">03 · 가상 세트</span>
<span style="display:block;font-size:20px;font-weight:700;margin:6px 0">Turn</span>
<span class="muted" style="font-size:13px">사진 한 장으로 360° 세트를 만듭니다.</span>
</button>
</div>
<div style="display:flex;align-items:baseline;gap:12px;margin:36px 0 14px">
<h2 style="font-size:20px;margin:0">프로젝트 · 최근 에셋</h2>
<button class="btn btn-outline">모두 보기 &rarr;</button>
</div>
<div style="display:flex;gap:14px;overflow-x:auto;padding-bottom:8px">
<div class="card" style="width:200px;flex:none;overflow:hidden;padding:0">
<div class="img-ph" style="height:111px;border-radius:0;border:none">아빠 썸네일</div>
<div style="padding:12px">
<p style="margin:0 0 6px"><span class="chip">인물</span> <strong style="font-size:15px">아빠</strong> <button class="btn btn-outline" style="padding:2px 8px;float:right" aria-label="아빠 이름 바꾸기">&#9998;</button></p>
<div style="margin:10px 0"><p class="muted" style="font-size:12px;margin:0">&#9638; 안3 가족 SUV 광고 › 인물</p></div>
<button class="btn btn-outline" style="font-size:12px;margin:0 0 6px">Flex Board에 쓰기</button><br>
<button class="btn btn-outline" style="font-size:12px">영상 만들기</button>
</div>
</div>
<div class="card" style="width:200px;flex:none;overflow:hidden;padding:0">
<div class="img-ph" style="height:111px;border-radius:0;border:none">엄마 썸네일</div>
<div style="padding:12px">
<p style="margin:0 0 6px"><span class="chip">인물</span> <strong style="font-size:15px">엄마</strong> <button class="btn btn-outline" style="padding:2px 8px;float:right" aria-label="엄마 이름 바꾸기">&#9998;</button></p>
<div style="margin:10px 0"><p class="muted" style="font-size:12px;margin:0">&#9638; 안3 가족 SUV 광고 › 인물</p></div>
<button class="btn btn-outline" style="font-size:12px;margin:0 0 6px">Flex Board에 쓰기</button><br>
<button class="btn btn-outline" style="font-size:12px">영상 만들기</button>
</div>
</div>
<div class="card" style="width:200px;flex:none;overflow:hidden;padding:0">
<div class="img-ph" style="height:111px;border-radius:0;border:none">아들 썸네일</div>
<div style="padding:12px">
<p style="margin:0 0 6px"><span class="chip">인물</span> <strong style="font-size:15px">아들</strong> <button class="btn btn-outline" style="padding:2px 8px;float:right" aria-label="아들 이름 바꾸기">&#9998;</button></p>
<div style="margin:10px 0"><p class="muted" style="font-size:12px;margin:0">&#9638; 안3 가족 SUV 광고 › 인물</p></div>
<button class="btn btn-outline" style="font-size:12px;margin:0 0 6px">Flex Board에 쓰기</button><br>
<button class="btn btn-outline" style="font-size:12px">영상 만들기</button>
</div>
</div>
<div class="card" style="width:200px;flex:none;overflow:hidden;padding:0">
<div class="img-ph" style="height:111px;border-radius:0;border:none">아기 썸네일</div>
<div style="padding:12px">
<p style="margin:0 0 6px"><span class="chip">인물</span> <strong style="font-size:15px">아기</strong> <button class="btn btn-outline" style="padding:2px 8px;float:right" aria-label="아기 이름 바꾸기">&#9998;</button></p>
<div style="margin:10px 0"><p class="muted" style="font-size:12px;margin:0">&#9638; 안3 가족 SUV 광고 › 인물</p></div>
<button class="btn btn-outline" style="font-size:12px;margin:0 0 6px">Flex Board에 쓰기</button><br>
<button class="btn btn-outline" style="font-size:12px">영상 만들기</button>
</div>
</div>
<div class="card" style="width:200px;flex:none;overflow:hidden;padding:0">
<div class="img-ph" style="height:111px;border-radius:0;border:none">집 앞 정면 썸네일</div>
<div style="padding:12px">
<p style="margin:0 0 6px"><span class="chip">배경</span> <strong style="font-size:15px">집 앞 정면</strong> <button class="btn btn-outline" style="padding:2px 8px;float:right" aria-label="집 앞 정면 이름 바꾸기">&#9998;</button></p>
<div style="margin:10px 0"><p class="muted" style="font-size:12px;margin:0">&#9638; 안3 가족 SUV 광고 › 배경</p></div>
<button class="btn btn-outline" style="font-size:12px;margin:0 0 6px">Flex Board에 쓰기</button><br>
<button class="btn btn-outline" style="font-size:12px">영상 만들기</button>
</div>
</div>
<div class="card" style="width:200px;flex:none;overflow:hidden;padding:0">
<div class="img-ph" style="height:111px;border-radius:0;border:none">차 실내 전체 썸네일</div>
<div style="padding:12px">
<p style="margin:0 0 6px"><span class="chip">배경</span> <strong style="font-size:15px">차 실내 전체</strong> <button class="btn btn-outline" style="padding:2px 8px;float:right" aria-label="차 실내 전체 이름 바꾸기">&#9998;</button></p>
<div style="margin:10px 0"><p class="muted" style="font-size:12px;margin:0">&#9638; 안3 가족 SUV 광고 › 배경</p></div>
<button class="btn btn-outline" style="font-size:12px;margin:0 0 6px">Flex Board에 쓰기</button><br>
<button class="btn btn-outline" style="font-size:12px">영상 만들기</button>
</div>
</div>
<div class="card" style="width:200px;flex:none;overflow:hidden;padding:0">
<div class="img-ph" style="height:111px;border-radius:0;border:none">차 실내 운전석 썸네일</div>
<div style="padding:12px">
<p style="margin:0 0 6px"><span class="chip">배경</span> <strong style="font-size:15px">차 실내 운전석</strong> <button class="btn btn-outline" style="padding:2px 8px;float:right" aria-label="차 실내 운전석 이름 바꾸기">&#9998;</button></p>
<div style="margin:10px 0"><p style="font-size:13px;color:#ececee;margin:0 0 4px">프로젝트 없음</p>
<button class="btn btn-outline" style="font-size:12px;padding:2px 9px">프로젝트로 옮기기</button></div>
<button class="btn btn-outline" style="font-size:12px;margin:0 0 6px">Flex Board에 쓰기</button><br>
<button class="btn btn-outline" style="font-size:12px">영상 만들기</button>
</div>
</div>
<div class="card" style="width:200px;flex:none;overflow:hidden;padding:0">
<div class="img-ph" style="height:111px;border-radius:0;border:none">아기 카시트·쪽쪽이 썸네일</div>
<div style="padding:12px">
<p style="margin:0 0 6px"><span class="chip">소품</span> <strong style="font-size:15px">아기 카시트·쪽쪽이</strong> <button class="btn btn-outline" style="padding:2px 8px;float:right" aria-label="아기 카시트·쪽쪽이 이름 바꾸기">&#9998;</button></p>
<div style="margin:10px 0"><p class="muted" style="font-size:12px;margin:0">&#9638; 안3 가족 SUV 광고 › 소품</p></div>
<button class="btn btn-outline" style="font-size:12px;margin:0 0 6px">Flex Board에 쓰기</button><br>
<button class="btn btn-outline" style="font-size:12px">영상 만들기</button>
</div>
</div>
<div class="card" style="width:200px;flex:none;overflow:hidden;padding:0">
<div class="img-ph" style="height:111px;border-radius:0;border:none">소금 사막 · 흩날리는 사진(가로) 썸네일</div>
<div style="padding:12px">
<p style="margin:0 0 6px"><span class="chip">배경</span> <strong style="font-size:15px">소금 사막 · 흩날리는 사진(가로)</strong> <button class="btn btn-outline" style="padding:2px 8px;float:right" aria-label="소금 사막 · 흩날리는 사진(가로) 이름 바꾸기">&#9998;</button></p>
<div style="margin:10px 0"><p class="muted" style="font-size:12px;margin:0">&#9638; Seedream 배너 › 배경</p></div>
<button class="btn btn-outline" style="font-size:12px;margin:0 0 6px">Flex Board에 쓰기</button><br>
<button class="btn btn-outline" style="font-size:12px">영상 만들기</button>
</div>
</div>
<div class="card" style="width:200px;flex:none;overflow:hidden;padding:0">
<div class="img-ph" style="height:111px;border-radius:0;border:none">소금 사막 · 흩날리는 사진(세로) 썸네일</div>
<div style="padding:12px">
<p style="margin:0 0 6px"><span class="chip">배경</span> <strong style="font-size:15px">소금 사막 · 흩날리는 사진(세로)</strong> <button class="btn btn-outline" style="padding:2px 8px;float:right" aria-label="소금 사막 · 흩날리는 사진(세로) 이름 바꾸기">&#9998;</button></p>
<div style="margin:10px 0"><p class="muted" style="font-size:12px;margin:0">&#9638; Seedream 배너 › 배경</p></div>
<button class="btn btn-outline" style="font-size:12px;margin:0 0 6px">Flex Board에 쓰기</button><br>
<button class="btn btn-outline" style="font-size:12px">영상 만들기</button>
</div>
</div>
</div>
<div style="margin:36px 0 14px">
<h2 style="font-size:20px;margin:0;display:inline">모든 컷을 연출하세요</h2>
<span class="muted" style="font-size:14px;margin-left:10px">컷을 나누고, 동선을 리허설하고, 세트를 만든 뒤 영상으로 보냅니다.</span>
</div>
<div style="display:flex;gap:14px">
<button class="card" style="flex:1;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:200px;border-radius:0;border:none">Flex Board 스토리보드 그리드 (3&times;3컷)</div>
<div style="padding:14px 16px;display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
<span><strong style="display:block;font-size:16px">Flex Board</strong><span class="muted" style="font-size:13px">시나리오 &rarr; 6~36컷 스토리보드</span></span>
<span style="white-space:nowrap">열기 &rarr;</span>
</div>
</button>
<button class="card" style="flex:1;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:200px;border-radius:0;border:none">Blocking Board 3D 리허설 화면</div>
<div style="padding:14px 16px;display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
<span><strong style="display:block;font-size:16px">Blocking Board <span class="chip">BETA</span></strong><span class="muted" style="font-size:13px">동선을 그리고 3D로 미리 보기</span></span>
<span style="white-space:nowrap">열기 &rarr;</span>
</div>
</button>
<button class="card" style="flex:1;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:200px;border-radius:0;border:none">Turn 360&deg; 세트 화면</div>
<div style="padding:14px 16px;display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
<span><strong style="display:block;font-size:16px">Turn <span class="chip">신규</span></strong><span class="muted" style="font-size:13px">사진 한 장 &rarr; 360&deg; 세트</span></span>
<span style="white-space:nowrap">열기 &rarr;</span>
</div>
</button>
</div>
<div style="display:flex;align-items:baseline;gap:12px;margin:36px 0 14px">
<h2 style="font-size:20px;margin:0">더 많은 도구</h2>
<span class="muted" style="font-size:14px">이미지·영상·오디오 도구 22개</span>
<span style="flex:1"></span>
<button class="btn btn-outline">전체 도구 보기 &rarr;</button>
</div>
<div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:8px">
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">Director's Cut 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">Director's Cut</strong><span class="muted" style="font-size:13px">그림체 + 대본 → 9컷 스토리보드</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">Art Director Pro 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">Art Director Pro</strong><span class="muted" style="font-size:13px">모든 컷에서 같은 인물</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">SceneSnap 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">SceneSnap</strong><span class="muted" style="font-size:13px">이미지 1장에서 키프레임 6장</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">YouTube Ref 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">YouTube Ref</strong><span class="muted" style="font-size:13px">유튜브 영상의 느낌으로 스토리보드</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">Director's Sequence 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">Director's Sequence</strong><span class="muted" style="font-size:13px">키프레임 + 줄거리 → 8장면</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">Face Swap 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">Face Swap</strong><span class="muted" style="font-size:13px">원래 얼굴을 다른 얼굴로 정확히</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">Expression Transformer 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">Expression Transformer</strong><span class="muted" style="font-size:13px">표정·시점·크기를 바꿔요</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">ClothSwap 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">ClothSwap</strong><span class="muted" style="font-size:13px">옷 부분을 칠하면 참고 옷으로</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">이미지 업스케일 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">이미지 업스케일</strong><span class="muted" style="font-size:13px">저화질 사진 → 4K (Topaz)</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">CineGrade · AI 색보정 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">CineGrade · AI 색보정</strong><span class="muted" style="font-size:13px">영화 장면의 색을 AI가 그대로</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">Cinematic Image Blender 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">Cinematic Image Blender</strong><span class="muted" style="font-size:13px">인물 + 배경 합치기</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">Auto Angle Generator 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">Auto Angle Generator</strong><span class="muted" style="font-size:13px">이미지 1장에서 최대 34각도</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">SpinAngle 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">SpinAngle</strong><span class="muted" style="font-size:13px">원 위에서 카메라 자리 고르기</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">Arrow View 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">Arrow View</strong><span class="muted" style="font-size:13px">화살표를 그리면 그 시점으로</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">Lip Sync 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">Lip Sync</strong><span class="muted" style="font-size:13px">어떤 목소리에도 입 모양 맞추기</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">영상 업스케일 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">영상 업스케일</strong><span class="muted" style="font-size:13px">흐린 영상을 4K까지 선명하게</span></div>
</button>
<button class="card" style="width:210px;flex:none;text-align:left;padding:0;overflow:hidden;background:#161618;color:#ececee">
<div class="img-ph" style="height:117px;border-radius:0;border:none">SeedAudio 썸네일</div>
<div style="padding:10px 12px"><strong style="display:block;font-size:14px;margin:0 0 4px">SeedAudio</strong><span class="muted" style="font-size:13px">스튜디오 · 보이스 · 드라마 · 템플릿</span></div>
</button>
</div>
</main>
</div>
</section>
</template>
