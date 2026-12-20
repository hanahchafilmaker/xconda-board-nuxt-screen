# 공용 부품 후보 전수 조사 (2026-12-20)

`app/**/*.vue` 전체(`ui/` 제외)를 스크립트로 훑어서 찾은 결과예요.
같은 마크업·문구가 여러 파일에 복사돼 있거나, 공용 부품이 이미 있는데 손으로 다시 만든 곳을 모았어요.
"영향"은 한 번 고치면 같이 바뀌어야 하는 곳의 수예요.

## 1순위 — 복사본이 많고, 어긋나면 사용자 눈에 바로 보이는 것

| # | 후보 | 지금 상태 | 영향 | 제안 |
|---|---|---|---|---|
| 1 | ✅ **요금 화면 3벌 × 3기기** (PricingPage로 통합) | `PricingScreen`·`PricingTabletScreen`·`PricingMobileScreen` 각각 요금제(20)·결제 확인(21)·승인 실패(37)를 **페이지 전체를 3번 복사**. 21·37은 20과 같은 페이지에 모달만 다름 | 9벌 (부가세 포함 32곳, 워크스페이스 비교표 문구 13곳씩, 머리말·안내 문구 8~9곳씩) | 페이지 본문 1개(`PricingPage`) + 상태별 모달(`PayConfirmModal`·`PayFailedModal`)로 분리. 비교표 행은 `pricing.ts` 데이터로 |
| 2 | ✅ **좌측 사이드바(메뉴 찾기)** | 완료: 14개 화면 파일의 손그림 사이드바·태블릿 가로 스트립 27곳 → `XSideNav` 1개 + `data/nav.ts`(IA v0.9). 서비스 셸은 화면 사이드바를 꺼내지 않으므로(`removeSidebar`) 안 쓰이던 셸 사이드바 함수 7개·폭 셀렉터 CSS 50규칙도 삭제. MCP 사이드바(`McpSidebar`, 아이콘형)는 별도 | 14파일 | — |
| 3 | **모바일 하단 메뉴** | 12곳이 같은 5칸 nav를 손으로 작성. `McpBottomNav`는 MCP 2곳만 사용 | 10파일 | `XBottomNav`(현재 탭만 prop)로 통일 |
| 4 | **모바일 스튜디오 메뉴 트리** | "스튜디오 — 어떻게 시작할까요?", "이미지 — 이미지 생성 · …" 등 7줄이 6개 화면에 8벌 | 6파일 | 2번 메뉴 데이터 재사용(`XMobileMenu`) |
| 5 | **생성 폼 안내 묶음** | "개인 라이브러리 자동 저장 · 프로젝트 미연결"(15곳), "@를 치면 내 에셋을 불러와요"(12), "작성하는 동안 … 자동 저장"(10), "참조: 이미지 30 · 영상 10 · 오디오 10"(5), 초안/1080p 안내(14~15) | VideoGen·VideoGenMobile·ImageEdit·VideoEdit | `GenFormNotes`·`DraftFinalNotice` 부품 + 문구 데이터 |
| 6 | **크레딧 숫자 하드코딩** | "N 크레딧"이 화면에 직접 38곳(VideoGen 25, VideoGenMobile 7, Signup 3…) | 5파일 | `XCreditBadge`/단가 계산(`models.ts`·`VIDEO_RATES`)으로 |

## 2순위 — 공용 부품이 이미 있는데 손으로 다시 만든 것

| # | 공용 부품 | 손으로 만든 곳 | 비고 |
|---|---|---|---|
| 7 | `XModal` (14파일 사용) | `role="dialog"`를 직접 만든 곳 35개 / 21파일 | 닫기·Esc·포커스·딤 동작이 제각각. "닫기" 글자 버튼 16곳, X 아이콘 닫기 34곳 혼재 → 닫기 방식도 하나로 |
| 8 | `XInput` (12곳) | 날 `<input>` 119곳/26파일, `<textarea>` 35곳/17파일, `<select>` 29곳/8파일 | Blocking Board(BbStage·BbInspector)·FlexBoard·Workspace가 많음. `XTextarea`·`XSelect`(또는 `SelectMenu`) 추가 필요 |
| 9 | `SegmentControl` (9파일) | 요금 화면의 `rounded-full p-1` 알약 토글, 요금 탭 `XButton` 3개 묶음, `role="tablist"` 직접 구현 16곳/10파일 | 탭/세그먼트 하나로 |
| 10 | `<details>` 접기 | 49곳/20파일이 각자 스타일(`tree-summary`, `ws-fold`, `ie-card-more` …) | `XFaq`처럼 `XDisclosure` 하나로 |
| 11 | 진행 막대 | `role="progressbar"` 7곳/3파일 각자 구현 | `XProgress` |
| 12 | 통계 카드(라벨 + 큰 숫자 + 보조) | Workspace·Pricing 7곳 | `XStat` |
| 13 | 빈 상태("아직 … 없어요") | 6파일 각자 | `XEmpty` |
| 14 | 검색창 | 10곳/6파일 | `XSearch` (아래 15번과 함께) |

## 3순위 — 만들어 두고 안 쓰는 공용 부품

| # | 부품 | 상태 |
|---|---|---|
| 15 | `components/blocks/` 8개 (`SearchFilterBar`, `AssetCardGrid`, `StartCardGrid`, `ThumbnailCardGrid`, `ThumbnailRowList`, `ToolCardGrid`, `ScreenSection`, `HeroCutCard`) | **어디서도 쓰지 않음(0곳).** 화면들은 같은 그리드를 각자 다시 작성. 채택하거나 삭제 |
| 16 | 랜딩·가입·메뉴 소개 문구 | "AI로 영상 한 컷부터 작품까지", 히어로 컷 설명 등이 Landing·Signup·CommonMenu에 3~7벌 → `HeroCutCard`(15번) 재사용 |

## 셸 쪽 신호

- `pages/service.vue`가 3,953줄이고, 화면마다 다른 마크업을 **실행 중 DOM을 고쳐서**(헤더 주입, 사이드바 접기, 버튼 비활성화, ⋯ 메뉴 삽입) 맞추고 있어요.
  위 2·3·7번을 부품으로 바꾸면 이 보정 코드의 상당 부분이 필요 없어져요.

## 권장 순서

1. **요금 화면(1)** — 이번 정본 작업과 이어지고, 9벌 → 1벌로 가장 크게 줄어요.
2. **사이드바·하단 메뉴·모바일 메뉴(2·3·4)** — 데이터 하나로 전 화면 메뉴가 같이 바뀌어요.
3. **모달·입력·세그먼트(7·8·9)** — 동작(닫기·포커스·키보드) 통일.
4. **생성 폼 안내·크레딧 숫자(5·6)**.
5. 나머지(10~16) 정리, 안 쓰는 `blocks/` 결정.

각 단계마다 `npm run lint` · `npm test` · 화면 위치 검사 · EN 한국어 누수 검사로 겉모습이 바뀌지 않았는지 확인해요.
