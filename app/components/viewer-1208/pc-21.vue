<!-- 21 PC · S-04 결제 확인 창 — source: parts/screens-21-25.html — Figma 1208_대표공지_VIVE_AI, static mock UI (no logic, no API). Text kept exactly as designed. -->
<template>
<section id="screen-21" class="screen" data-title="21 PC · S-04 결제 확인 창" style="max-width:1280px;margin:0 auto 48px;color:#111111;background:#fff;border:1px solid #e5e5e5">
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
      <p class="muted" style="margin:0 0 8px">요금제</p>
      <h1 style="font-size:28px;margin:0 0 8px">모든 기능을 하나의 구독으로</h1>
      <p style="color:#666666;margin:0 0 20px">어떤 요금제든 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
      <div style="display:flex;gap:8px;margin-bottom:16px">
        <button class="btn btn-dark">구독</button>
        <button class="btn btn-outline">크레딧 팩</button>
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:20px">
        <button class="btn btn-dark">월간 결제</button>
        <button class="btn btn-outline">연간 결제</button>
        <span class="muted">연간 결제도 할인 없이 같은 금액이에요</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px">
        <div class="card" style="padding:20px">
          <h3 style="margin:0 0 8px">Lite</h3>
          <p style="margin:0;font-size:24px;font-weight:700">₩118,800 <span style="font-size:14px;font-weight:400;color:#666666">/월</span></p>
          <p class="muted" style="margin:4px 0 12px">부가세 포함</p>
          <p style="margin:0 0 12px">매달 2,000 크레딧</p>
          <ul style="margin:0 0 16px;padding-left:18px;color:#666666">
            <li>Flex Board 이미지 ○○장</li>
            <li>GPT Image 2 ○○장</li>
            <li>Turn 360° ○○회</li>
            <li>Seedance 2.5 · 1080p 약 ○○초</li>
          </ul>
          <button class="btn btn-outline" style="width:100%">Lite 시작하기</button>
        </div>
        <div class="card" style="padding:20px;border:2px solid #FDCB1D">
          <h3 style="margin:0 0 8px">Plus <span class="chip" style="background:#FDCB1D">가장 많이 고름</span></h3>
          <p style="margin:0;font-size:24px;font-weight:700">₩298,800 <span style="font-size:14px;font-weight:400;color:#666666">/월</span></p>
          <p class="muted" style="margin:4px 0 12px">부가세 포함</p>
          <p style="margin:0 0 12px">매달 5,100 크레딧</p>
          <ul style="margin:0 0 16px;padding-left:18px;color:#666666">
            <li>Flex Board 이미지 ○○장</li>
            <li>GPT Image 2 ○○장</li>
            <li>Turn 360° ○○회</li>
            <li>Seedance 2.5 · 1080p 약 ○○초</li>
          </ul>
          <button class="btn btn-yellow" style="width:100%">Plus 시작하기</button>
        </div>
        <div class="card" style="padding:20px">
          <h3 style="margin:0 0 8px">Pro</h3>
          <p style="margin:0;font-size:24px;font-weight:700">₩598,800 <span style="font-size:14px;font-weight:400;color:#666666">/월</span></p>
          <p class="muted" style="margin:4px 0 12px">부가세 포함</p>
          <p style="margin:0 0 12px">매달 10,500 크레딧</p>
          <ul style="margin:0 0 16px;padding-left:18px;color:#666666">
            <li>Flex Board 이미지 ○○장</li>
            <li>GPT Image 2 ○○장</li>
            <li>Turn 360° ○○회</li>
            <li>Seedance 2.5 · 1080p 약 ○○초</li>
          </ul>
          <button class="btn btn-outline" style="width:100%">Pro 시작하기</button>
        </div>
      </div>
      <p class="muted" style="margin:16px 0 4px">카드의 양은 크레딧을 그 기능에만 다 썼을 때의 예상치예요(Seedance는 1080p 기준). 실제 차감은 생성 화면에 표시돼요.</p>
      <p class="muted" style="margin:0 0 24px">개인 구독은 매월 자동 결제돼요 · 쓰지 않은 구독 크레딧은 결제 주기 종료 시 소멸해요 · 해지하면 다음 결제일부터 결제가 멈춰요. · 요금제를 낮추거나 탈퇴하면 적용일을 미리 알려 드려요. · 국내는 Toss 원화(KRW) 부가세 포함, 해외는 Stripe 달러(USD) 세금 별도예요.</p>
      <div class="card" style="padding:20px;margin-bottom:24px">
        <h2 style="font-size:18px;margin:0 0 16px">어느 요금제가 맞을지 모르겠다면 — 이번 달에 뭘 만들까요?</h2>
        <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:8px"><span>Seedance 2.5 · 1080p 영상</span><span>30초</span></div>
        <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:8px"><span>Flex Board 이미지</span><span>40장</span></div>
        <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px"><span>Turn 360° 공간</span><span>1회</span></div>
        <p style="margin:0 0 8px">필요한 크레딧 약 ○○</p>
        <p class="muted" style="margin:0">위 카드에 「내 사용량에 맞음」이 표시돼요. 480p 초안으로 먼저 확인하면 1080p를 다시 뽑는 일이 줄어요.</p>
      </div>
      <h2 style="font-size:22px;margin:0 0 8px">워크스페이스</h2>
      <p style="color:#666666;margin:0 0 16px">팀과 함께 쓰는 작업 공간이에요. 조직 구독(연간 계약 · 연 1회 일시불 결제 · 매월 크레딧 지급)과 Enterprise에서 쓸 수 있어요.</p>
      <table style="width:100%;border-collapse:collapse;margin-bottom:8px">
        <thead>
          <tr style="border-bottom:1px solid #e5e5e5;text-align:left">
            <th style="padding:10px 12px"></th>
            <th style="padding:10px 12px">개인 구독<br><span class="muted" style="font-weight:400">워크스페이스 없음</span></th>
            <th style="padding:10px 12px">조직 구독<br><span class="muted" style="font-weight:400">연간 계약 · 연 1회 일시불</span></th>
            <th style="padding:10px 12px">Enterprise<br><span class="muted" style="font-weight:400">신청 후 심사</span><br><button class="btn btn-outline" style="margin-top:6px">이용 신청</button></th>
          </tr>
        </thead>
        <tbody>
          <tr style="border-bottom:1px solid #e5e5e5"><td style="padding:10px 12px">워크스페이스 인원(본인 포함)</td><td style="padding:10px 12px">✕</td><td style="padding:10px 12px">Lite 1 · Plus 3 · Pro 5</td><td style="padding:10px 12px">별도 협의</td></tr>
          <tr style="border-bottom:1px solid #e5e5e5"><td style="padding:10px 12px">멤버 초대</td><td style="padding:10px 12px">✕</td><td style="padding:10px 12px">Plus 이상</td><td style="padding:10px 12px">✓</td></tr>
          <tr style="border-bottom:1px solid #e5e5e5"><td style="padding:10px 12px">조직 프로젝트별 크레딧 배분·회수</td><td style="padding:10px 12px">✕</td><td style="padding:10px 12px">✓</td><td style="padding:10px 12px">✓</td></tr>
          <tr style="border-bottom:1px solid #e5e5e5"><td style="padding:10px 12px">조직 프로젝트 예산 요청·승인</td><td style="padding:10px 12px">✕</td><td style="padding:10px 12px">✓</td><td style="padding:10px 12px">✓</td></tr>
          <tr style="border-bottom:1px solid #e5e5e5"><td style="padding:10px 12px">내 크레딧을 워크스페이스로 옮기기</td><td style="padding:10px 12px">✕</td><td style="padding:10px 12px">✓</td><td style="padding:10px 12px">✓</td></tr>
          <tr style="border-bottom:1px solid #e5e5e5"><td style="padding:10px 12px">만료 예정 크레딧 확인·7일 전 알림</td><td style="padding:10px 12px">✕</td><td style="padding:10px 12px">✓</td><td style="padding:10px 12px">✓</td></tr>
          <tr style="border-bottom:1px solid #e5e5e5"><td style="padding:10px 12px">크레딧 추가 요청</td><td style="padding:10px 12px">✕</td><td style="padding:10px 12px">✕</td><td style="padding:10px 12px">✓</td></tr>
          <tr style="border-bottom:1px solid #e5e5e5"><td style="padding:10px 12px">크레딧 기한</td><td style="padding:10px 12px">다음 결제일에 사라짐</td><td style="padding:10px 12px">지급일부터 1년</td><td style="padding:10px 12px">별도 협의</td></tr>
          <tr style="border-bottom:1px solid #e5e5e5"><td style="padding:10px 12px">가격</td><td style="padding:10px 12px">₩○○ / 월</td><td style="padding:10px 12px">₩○○ / 년(연 1회 일시불)</td><td style="padding:10px 12px">별도 협의</td></tr>
        </tbody>
      </table>
      <p class="muted" style="margin:0 0 24px">Enterprise는 멤버 수와 생성 크레딧을 따로 정해요. 신청하면 심사 후 안내해 드려요.</p>
      <h2 style="font-size:22px;margin:0 0 8px">기능별 단가</h2>
      <p style="color:#666666;margin:0 0 16px">Seedance 영상 길이별 차감 크레딧이에요.</p>
      <table style="width:100%;border-collapse:collapse;margin-bottom:8px">
        <thead>
          <tr style="border-bottom:1px solid #e5e5e5;text-align:left">
            <th style="padding:10px 12px">해상도</th><th style="padding:10px 12px">1초</th><th style="padding:10px 12px">5초</th><th style="padding:10px 12px">10초</th><th style="padding:10px 12px">15초</th><th style="padding:10px 12px">영상 레퍼런스 입력 시 1초</th>
          </tr>
        </thead>
        <tbody>
          <tr style="border-bottom:1px solid #e5e5e5"><td style="padding:10px 12px">480p</td><td style="padding:10px 12px">○○</td><td style="padding:10px 12px">○○</td><td style="padding:10px 12px">○○</td><td style="padding:10px 12px">○○</td><td style="padding:10px 12px">○○</td></tr>
          <tr style="border-bottom:1px solid #e5e5e5"><td style="padding:10px 12px">720p</td><td style="padding:10px 12px">○○</td><td style="padding:10px 12px">○○</td><td style="padding:10px 12px">○○</td><td style="padding:10px 12px">○○</td><td style="padding:10px 12px">○○</td></tr>
          <tr style="border-bottom:1px solid #e5e5e5"><td style="padding:10px 12px">1080p</td><td style="padding:10px 12px">○○</td><td style="padding:10px 12px">○○</td><td style="padding:10px 12px">○○</td><td style="padding:10px 12px">○○</td><td style="padding:10px 12px">○○</td></tr>
        </tbody>
      </table>
      <p class="muted" style="margin:0 0 24px">영상 레퍼런스 입력은 입력 영상 길이 + 출력 영상 길이를 합쳐서 계산해요. 가격이 바뀌면 적용 전에 허브 공지로 먼저 알려 드려요.</p>
      <h2 style="font-size:22px;margin:0 0 16px">자주 묻는 것</h2>
      <details open style="border:1px solid #e5e5e5;border-radius:8px;padding:12px 16px;margin-bottom:8px">
        <summary style="cursor:pointer;font-weight:700">▼ 남은 크레딧은 다음 달로 넘어가나요?</summary>
        <p style="margin:8px 0">개인 구독은 넘어가지 않아요. 쓰지 않은 구독 크레딧은 결제 주기 종료 시 소멸해요. 크레딧 팩은 결제일부터 1년, 조직 플랜은 지급일부터 1년 동안 써요.</p>
        <p style="margin:8px 0">개인 크레딧을 조직에 할당하면 할당일부터 1년, 크레딧 팩을 할당하면 원래 만료일이 그대로 유지돼요.</p>
        <p style="margin:8px 0 0">웰컴 크레딧은 조직에 할당할 수 없어요.</p>
      </details>
      <details style="border:1px solid #e5e5e5;border-radius:8px;padding:12px 16px;margin-bottom:8px">
        <summary style="cursor:pointer;font-weight:700">▶ 요금제마다 쓸 수 있는 모델이 다른가요?</summary>
        <p style="margin:8px 0 0">아니요. 모든 요금제에서 모든 기능과 모든 AI 모델을 씁니다. 차이는 크레딧 양뿐이에요.</p>
      </details>
      <details style="border:1px solid #e5e5e5;border-radius:8px;padding:12px 16px;margin-bottom:8px">
        <summary style="cursor:pointer;font-weight:700">▶ 생성이 실패하면 크레딧은요?</summary>
        <p style="margin:8px 0 0">생성이 실패하면 쓴 크레딧은 자동으로 돌려받아요. 사용 내역에 + 로 남고 바로 다시 실행할 수 있어요.</p>
      </details>
      <details style="border:1px solid #e5e5e5;border-radius:8px;padding:12px 16px;margin-bottom:8px">
        <summary style="cursor:pointer;font-weight:700">▶ 환불은 어떻게 하나요?</summary>
        <p style="margin:8px 0 0">결제 후 7일 이내라면, 사용하지 않은 크레딧만큼 부분 환불돼요. 수수료는 없어요. 조직에 할당한 크레딧은 사용한 것으로 봐요. 조직 연간 계약을 월 할부로 냈다면 첫 할부금만 환불 대상이에요.</p>
      </details>
      <details style="border:1px solid #e5e5e5;border-radius:8px;padding:12px 16px;margin-bottom:8px">
        <summary style="cursor:pointer;font-weight:700">▶ 해지하면 어떻게 되나요?</summary>
        <p style="margin:8px 0 0">개인 구독은 다음 결제일부터 자동 결제가 멈추고, 일할 환불은 없어요. 조직 연간 계약을 중도 해지하면 그달 말까지 쓰고 끝나요. 남은 할부금은 청구하지 않고 따로 환불하지 않아요.</p>
      </details>
    </main>
  </div>
  <div style="background:rgba(17,17,17,.45);padding:60px 20px;display:flex;justify-content:center">
    <div class="card" role="dialog" aria-label="Plus 구독 결제 확인" style="width:420px;max-width:100%;padding:21px;background:#fff">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <h3 style="margin:0">Plus 구독</h3>
        <button class="btn btn-outline">닫기</button>
      </div>
      <dl style="margin:0 0 16px">
        <div style="display:flex;justify-content:space-between;gap:12px;padding:6px 0"><dt>이번 결제</dt><dd style="margin:0">₩298,800 · 부가세 포함</dd></div>
        <div style="display:flex;justify-content:space-between;gap:12px;padding:6px 0"><dt>크레딧 지급</dt><dd style="margin:0">결제 즉시 5,100 크레딧</dd></div>
        <div style="display:flex;justify-content:space-between;gap:12px;padding:6px 0"><dt>다음 결제일</dt><dd style="margin:0">결제일로부터 1년 뒤</dd></div>
        <div style="display:flex;justify-content:space-between;gap:12px;padding:6px 0"><dt>해지하면</dt><dd style="margin:0">다음 결제일부터 결제가 멈춰요 · 적용일은 미리 알려 드려요.</dd></div>
      </dl>
      <p class="muted" style="margin:0 0 16px">계약 총액: ₩298,800 (연간 일시불) 실제 청구 금액: ₩298,800 · 부가세 포함 결제일: ○○○○.○○.○○ 지급일: 결제 즉시 해지 적용일: 다음 결제일(결제일로부터 1년 뒤) 환불 조건: 결제 후 7일 이내, 미사용 크레딧만큼 부분 환불돼요. 수수료는 없어요.</p>
      <p style="margin:0 0 16px">요금제를 바꾸면 지금 남은 구독 크레딧 52,587개는 사라져요</p>
      <div style="display:flex;justify-content:flex-end;gap:8px">
        <button class="btn btn-outline">취소</button>
        <button class="btn btn-yellow">결제하기</button>
      </div>
    </div>
  </div>
</section>
</template>
