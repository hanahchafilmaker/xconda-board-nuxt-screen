<!-- 05 모바일 · S-15 이미지 생성 — source: parts/screens-mo-01-05.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="mo-05" class="screen" data-title="05 모바일 · S-15 이미지 생성" style="background:#0e0e0f;color:#ececee;max-width:430px;margin:0 auto 32px;border:1px solid #2a2a2e;border-radius:8px;overflow:hidden">
<div style="width:390px;max-width:100%;margin:0 auto;min-height:844px;background:#0a0a0b;display:flex;flex-direction:column">
<header style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2a2a2e;background:#0a0a0bf0">
<button class="btn btn-dark" aria-label="뒤로" style="padding:10px 12px">←</button>
<strong style="font-size:15px;margin-left:4px">이미지 만들기</strong>
<span style="flex:1"></span>
<button class="btn btn-dark" aria-label="사용법" style="padding:10px 12px">?</button>
<span class="chip" style="font-size:13px;padding:6px 10px">3,000 크레딧</span>
</header>
<main style="padding:16px 16px 24px">
<label style="display:block;font-size:14px;font-weight:700;margin-bottom:8px">모델</label>
<button class="btn" style="display:flex;gap:8px;align-items:center;width:100%;text-align:left;background:#141416;border:1px solid #2a2a2e;border-radius:14px;padding:12px 15px;min-height:48px">
<span style="flex:1"><strong style="font-size:15px">Seedream 5.5</strong> <span class="chip" style="font-size:11px;padding:2px 8px">추천</span><br><span class="muted" style="font-size:12.5px;font-weight:400">참조 10장까지 · 1K · 1.5K · 2K · 기본 · New</span></span>
<span aria-hidden="true">›</span>
</button>
<label for="mo05-prompt" style="display:block;font-size:14px;font-weight:700;margin:20px 0 8px">설명</label>
<textarea id="mo05-prompt" rows="3" style="width:100%;box-sizing:border-box;background:#141416;color:#ececee;border:1px solid #2a2a2e;border-radius:14px;padding:12px 13px;font-size:14px;line-height:1.6;font-family:inherit;resize:vertical">해 질 녘 해안 도로, 흰색 전기차와 바다, 광고 사진 같은 햇살</textarea>
<div style="display:flex;align-items:baseline;justify-content:space-between;margin:20px 0 8px">
<label style="font-size:14px;font-weight:700">설정</label>
<span class="muted" style="font-size:12.5px">눌러서 바꾸기</span>
</div>
<div style="display:flex;gap:8px">
<button class="btn btn-dark" style="min-height:40px">비율 <strong>16:9</strong> ›</button>
<button class="btn btn-dark" style="min-height:40px">화질 <strong>2K</strong> ›</button>
</div>
<div style="display:flex;align-items:baseline;justify-content:space-between;margin:20px 0 8px">
<label style="font-size:14px;font-weight:700">생성 수</label>
<span class="muted" style="font-size:12.5px">9장까지</span>
</div>
<fieldset style="border:1px solid #2a2a2e;border-radius:14px;padding:8px 10px;margin:0">
<legend style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">생성할 장수</legend>
<div style="display:flex;justify-content:space-between">
<label style="display:flex;align-items:center;justify-content:center;width:35px;height:40px;border-radius:10px;background:#ffc629;color:#111;font-weight:700;cursor:pointer"><input type="radio" name="mo05-count" value="1" checked style="position:absolute;opacity:0">1</label>
<label style="display:flex;align-items:center;justify-content:center;width:35px;height:40px;border-radius:10px;background:#141416;cursor:pointer"><input type="radio" name="mo05-count" value="2" style="position:absolute;opacity:0">2</label>
<label style="display:flex;align-items:center;justify-content:center;width:35px;height:40px;border-radius:10px;background:#141416;cursor:pointer"><input type="radio" name="mo05-count" value="3" style="position:absolute;opacity:0">3</label>
<label style="display:flex;align-items:center;justify-content:center;width:35px;height:40px;border-radius:10px;background:#141416;cursor:pointer"><input type="radio" name="mo05-count" value="4" style="position:absolute;opacity:0">4</label>
<label style="display:flex;align-items:center;justify-content:center;width:35px;height:40px;border-radius:10px;background:#141416;cursor:pointer"><input type="radio" name="mo05-count" value="5" style="position:absolute;opacity:0">5</label>
<label style="display:flex;align-items:center;justify-content:center;width:35px;height:40px;border-radius:10px;background:#141416;cursor:pointer"><input type="radio" name="mo05-count" value="6" style="position:absolute;opacity:0">6</label>
<label style="display:flex;align-items:center;justify-content:center;width:35px;height:40px;border-radius:10px;background:#141416;cursor:pointer"><input type="radio" name="mo05-count" value="7" style="position:absolute;opacity:0">7</label>
<label style="display:flex;align-items:center;justify-content:center;width:35px;height:40px;border-radius:10px;background:#141416;cursor:pointer"><input type="radio" name="mo05-count" value="8" style="position:absolute;opacity:0">8</label>
<label style="display:flex;align-items:center;justify-content:center;width:35px;height:40px;border-radius:10px;background:#141416;cursor:pointer"><input type="radio" name="mo05-count" value="9" style="position:absolute;opacity:0">9</label>
</div>
</fieldset>
</main>
<div style="margin-top:auto;padding:12px 16px 24px;border-top:1px solid #2a2a2e">
<button class="btn btn-yellow" style="width:100%;min-height:56px;flex-direction:column;gap:2px;justify-content:center"><strong style="font-size:15px">생성 · 1장</strong><span style="font-size:12.5px;font-weight:400;opacity:.8">Seedream 5.5 · 16:9 · 2K · ○○ 크레딧</span></button>
</div>
</div>
</section>
</template>
