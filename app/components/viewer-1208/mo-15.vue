<!-- 15 모바일 · 튜토리얼 · 영상 모델 — source: parts/screens-mo-11-15.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-15" class="screen" data-title="15 모바일 · 튜토리얼 · 영상 모델" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
<header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #1a1a1c">
<a href="#" style="display:flex;align-items:center;justify-content:center;width:44px;height:44px;text-decoration:none;color:#ececee;font-size:22px" aria-label="뒤로">‹</a>
<strong style="font-size:15px">영상 만들기</strong>
<span style="flex:1"></span>
<button class="btn" style="width:40px;height:40px;padding:0;justify-content:center;font-size:18px" aria-label="사용법">🎓</button>
<a href="#" style="display:flex;align-items:center;gap:6px;text-decoration:none;color:#ececee;background:#1c1c1f;border:1px solid #2a2a2e;border-radius:12px;padding:9px 12px;font-size:14px">🕘 최근 작업</a>
</header>
<main style="position:relative;padding:6px 16px 24px">
<p style="font-size:14px;font-weight:700;margin:14px 0 8px">모델</p>
<button class="btn" style="display:flex;justify-content:space-between;align-items:center;width:100%;background:#141416;border:1px solid #2a2a2e;border-radius:14px;padding:10px 14px;text-align:left;margin-bottom:16px">
<span><span style="font-size:15px;font-weight:700">Seedance 2.5</span> <span style="background:#ffc629;color:#111111;border-radius:6px;padding:2px 8px;font-size:12px;font-weight:700;margin-left:4px">추천</span><br><span class="muted" style="font-size:12px">최대 30초 · ~1080p · 소리 · 참조 30장</span></span>
<span style="color:#a3a3a9;font-size:18px">›</span>
</button>
<p style="font-size:14px;font-weight:700;margin:0 0 8px">생성 방식</p>
<div role="radiogroup" aria-label="생성 방식" style="display:flex;gap:4px;margin-bottom:12px">
<label style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;background:#141416;border:1px solid #2a2a2e;border-radius:9px;padding:8px 4px;font-size:12px;font-weight:700;color:#a9a9b0;cursor:pointer;text-align:center"><input type="radio" name="gen-mode-mo15" value="text" style="position:absolute;opacity:0"><span style="font-size:18px">✎</span>Text</label>
<label style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;background:#141416;border:1px solid #2a2a2e;border-radius:9px;padding:8px 4px;font-size:12px;font-weight:700;color:#a9a9b0;cursor:pointer;text-align:center"><input type="radio" name="gen-mode-mo15" value="image" style="position:absolute;opacity:0"><span style="font-size:18px">🖼</span>Image</label>
<label style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;background:#ffc629;border:1px solid #ffc629;border-radius:9px;padding:8px 4px;font-size:12px;font-weight:700;color:#111111;cursor:pointer;text-align:center"><input type="radio" name="gen-mode-mo15" value="reference" checked style="position:absolute;opacity:0"><span style="font-size:18px">👤</span>Reference</label>
<label style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;background:#141416;border:1px solid #2a2a2e;border-radius:9px;padding:8px 4px;font-size:12px;font-weight:700;color:#a9a9b0;cursor:pointer;text-align:center"><input type="radio" name="gen-mode-mo15" value="edit" style="position:absolute;opacity:0"><span style="font-size:18px">✂️</span>Edit</label>
<label style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;background:#141416;border:1px solid #2a2a2e;border-radius:9px;padding:8px 4px;font-size:12px;font-weight:700;color:#a9a9b0;cursor:pointer;text-align:center"><input type="radio" name="gen-mode-mo15" value="extend" style="position:absolute;opacity:0"><span style="font-size:18px">↔️</span>Extend</label>
</div>
<p style="margin:0 0 16px"><strong style="font-size:13px">Reference to Video</strong><br><span style="font-size:13px;color:#d8d8dc">레퍼런스 → 영상 · 인물 · 배경 사진 여러 장을 참조</span></p>
<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px"><strong style="font-size:14px">참조</strong><span class="muted" style="font-size:12px">이미지 0/30 · 영상·오디오도 가능</span></div>
<button class="btn btn-outline" style="width:76px;height:76px;border-style:dashed;justify-content:center;font-size:22px;margin-bottom:12px" aria-label="참조 추가">+</button>
<div style="display:flex;gap:8px;margin-bottom:16px">
<button class="btn btn-outline" style="padding:10px 14px">🖼 에셋 관리 · 묶음</button>
<label class="btn btn-outline" style="padding:10px 14px;cursor:pointer">⬆ 파일 올리기<input type="file" hidden></label>
</div>
<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px"><strong style="font-size:14px">장면 설명</strong><span class="muted" style="font-size:12px">0자</span></div>
<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
<span class="muted" style="font-size:13px">예시로 채우기</span>
<button class="btn btn-outline" style="padding:6px 12px;font-size:13px">손 · 불덩이</button>
<button class="btn btn-outline" style="padding:6px 12px;font-size:13px">해안 도로 전기차</button>
<button class="btn btn-outline" style="padding:6px 12px;font-size:13px">설원 사다리</button>
</div>
<textarea rows="3" placeholder="예) 어두운 벽 앞, 남자가 손을 내밀자 불씨가 커진다. 카메라는 고정." aria-label="장면 설명" style="width:100%;box-sizing:border-box;background:#1c1c1f;color:#ececee;border:1px solid #2a2a2e;border-radius:12px;padding:12px;font-size:14px;line-height:1.6;resize:vertical;font-family:inherit"></textarea>
<hr style="border:none;border-top:1px solid #2a2a2e;margin:20px 0 12px">
<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px"><strong style="font-size:14px">설정</strong><span class="muted" style="font-size:12px">눌러서 바꾸기</span></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:20px">
<button class="btn btn-outline" style="justify-content:center;padding:10px">비율 <strong>16:9</strong> ▾</button>
<button class="btn btn-outline" style="justify-content:center;padding:10px">품질 <strong>Draft 480p</strong> ▾</button>
<button class="btn btn-outline" style="justify-content:center;padding:10px">길이 <strong>선택</strong> ▾</button>
<button class="btn btn-outline" style="justify-content:center;padding:10px">소리 <strong>켬</strong> ▾</button>
</div>
<div style="display:flex;gap:8px">
<button class="btn" disabled style="flex:1;background:#1c1c1f;color:#77777d;border:1px solid #2a2a2e;border-radius:14px;padding:10px 16px;font-size:15px;font-weight:700;flex-direction:column;gap:2px;cursor:not-allowed">길이를 골라 주세요<span style="font-size:12px;font-weight:400">Draft 480p · 길이 선택 전 · 소리</span></button>
<button class="btn btn-yellow" style="background:#ffc629;color:#111111;border:none;border-radius:14px;padding:10px 20px;font-size:15px;font-weight:700">고르기</button>
</div>
<p style="font-size:13px;color:#a3a3a9;margin:12px 0 0">잔액 3,000</p>
<div style="position:absolute;top:117px;left:12px;right:12px;background:#141416;border:1px solid #2a2a2e;border-radius:18px;box-shadow:0 12px 20px rgba(0,0,0,0.8);padding:14px" role="dialog" aria-label="튜토리얼 STEP 1 / 7">
<div style="display:flex;align-items:center;gap:8px">
<span style="font-size:18px">🎛</span>
<span style="background:#1c1c1f;border:1px solid #2a2a2e;border-radius:6px;padding:3px 8px;font-size:12px">STEP 1 / 7</span>
<span style="flex:1"></span>
<button class="btn" style="width:36px;height:36px;padding:0;justify-content:center;font-size:18px" aria-label="닫기">✕</button>
</div>
<strong style="display:block;font-size:16px;margin:12px 0 6px">모델 고르기</strong>
<p style="font-size:13px;color:#d8d8dc;line-height:1.6;margin:0 0 12px">처음이면 「추천」 Seedance 2.5를 쓰세요. 모델마다 최대 길이·화질·참조 장수가 달라요.</p>
<div style="height:4px;background:#2a2a2e;border-radius:2px;overflow:hidden;margin-bottom:14px"><div style="width:14.28%;height:100%;background:#ffc629"></div></div>
<div style="display:flex;justify-content:space-between;align-items:center">
<button class="btn" style="padding:10px 6px;color:#ececee">건너뛰기</button>
<button class="btn btn-yellow" style="background:#ffc629;color:#111111;border:none;border-radius:12px;padding:10px 16px;font-size:14px;font-weight:700">다음 →</button>
</div>
</div>
</main>
</section>
</template>
