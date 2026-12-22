# 공용 부품 후보 전수 조사 (2026-12-20)

`app/**/*.vue` 전체(`ui/` 제외)를 스크립트로 훑어서 찾은 결과예요.
같은 마크업·문구가 여러 파일에 복사돼 있거나, 공용 부품이 이미 있는데 손으로 다시 만든 곳을 모았어요.
"영향"은 한 번 고치면 같이 바뀌어야 하는 곳의 수예요.

## 1순위 — 복사본이 많고, 어긋나면 사용자 눈에 바로 보이는 것

| # | 후보 | 지금 상태 | 영향 | 제안 |
|---|---|---|---|---|
| 1 | ✅ **요금 화면 3벌 × 3기기** (PricingPage로 통합) | `PricingScreen`·`PricingTabletScreen`·`PricingMobileScreen` 각각 요금제(20)·결제 확인(21)·승인 실패(37)를 **페이지 전체를 3번 복사**. 21·37은 20과 같은 페이지에 모달만 다름 | 9벌 (부가세 포함 32곳, 워크스페이스 비교표 문구 13곳씩, 머리말·안내 문구 8~9곳씩) | 페이지 본문 1개(`PricingPage`) + 상태별 모달(`PayConfirmModal`·`PayFailedModal`)로 분리. 비교표 행은 `pricing.ts` 데이터로 |
| 2 | ✅ **좌측 사이드바(메뉴 찾기)** | 완료: 14개 화면 파일의 손그림 사이드바·태블릿 가로 스트립 27곳 → `XSideNav` 1개 + `data/nav.ts`(IA v0.9). 서비스 셸은 화면 사이드바를 꺼내지 않으므로(`removeSidebar`) 안 쓰이던 셸 사이드바 함수 7개·폭 셀렉터 CSS 50규칙도 삭제. MCP 사이드바(`McpSidebar`, 아이콘형)는 별도 | 14파일 | — |
| 3 | ✅ **모바일 하단 메뉴** | 완료(삭제): 태블릿·모바일 전용 화면은 2026-12-19에 없어졌고 전 기기가 PC 화면을 반응형으로 쓴다. 하단 메뉴 18벌은 어디서도 렌더되지 않아 공용화 대신 삭제. `McpBottomNav`·모바일/태블릿 전용 파일 5개 삭제 | — | — |
| 4 | ✅ **모바일 스튜디오 메뉴 트리** | 완료(삭제): 15개 화면 파일의 태블릿·모바일 분기와 함께 삭제(−3,370줄). 모바일 메뉴는 서비스 셸 햄버거 하나뿐 | — | — |
| 5 | **생성 폼 안내 묶음** | "개인 라이브러리 자동 저장 · 프로젝트 미연결"(15곳), "@를 치면 내 에셋을 불러와요"(12), "작성하는 동안 … 자동 저장"(10), "참조: 이미지 30 · 영상 10 · 오디오 10"(5), 초안/1080p 안내(14~15) | VideoGen·VideoGenMobile·ImageEdit·VideoEdit | `GenFormNotes`·`DraftFinalNotice` 부품 + 문구 데이터 |
| 6 | **크레딧 숫자 하드코딩** | "N 크레딧"이 화면에 직접 38곳(VideoGen 25, VideoGenMobile 7, Signup 3…) | 5파일 | `XCreditBadge`/단가 계산(`models.ts`·`VIDEO_RATES`)으로 |

## 2순위 — 공용 부품이 이미 있는데 손으로 다시 만든 것

| # | 공용 부품 | 손으로 만든 곳 | 비고 |
|---|---|---|---|
| 7 | `XModal` | ~~`role="dialog"`를 직접 만든 곳 35개 / 21파일~~ | **완료 (2026-12-22, 4-1단계)**. 딤+카드 모달 전부 XModal 하나로. 크기 4가지(sm 400 확인 · md 440 입력 · lg 560 상세 · xl 680 목록), `sheet`는 639px 이하에서만 아래 시트, 제목 줄·닫기 X·Esc·첫 포커스·Tab 순환·포커스 복귀를 XModal이 맡는다. 안쪽에 카드를 또 겹치던 것과 화면별 Esc·포커스 코드는 지움. 모달이 아닌 예외(전체 화면 뷰어·내보내기 서랍·Vibe 패널 안 시트·/1208 크게 보기·셸 도구 패널)는 `scripts/check.mjs` MODAL_EXCEPTIONS에 이유와 함께 적고, 그 밖에 `aria-modal`을 쓰면 lint 실패 |
| 8 | `XInput` · `XTextarea` · `XSelect` | ~~날 `<input>` 119곳, `<textarea>` 35곳, `<select>` 29곳~~ | **완료 (2026-12-22, 4-3단계)**. 글 입력칸은 세 부품 하나의 모양(카드 면·강한 테두리·PC 36/좁은 화면 44·노란 포커스·빨간 오류). 모양은 레이어 밖에 둬서 main.css 요소 규칙에 덮이지 않음. 검색 아이콘은 `icon` 슬롯, 지우기 버튼은 `end` 슬롯. 14파일 57곳 이전. 예외(프롬프트 작성기·채팅 입력·복사 상자·셸 문자열·블로킹보드 편집기)는 `scripts/check.mjs` FIELD_EXCEPTIONS, 그 밖에 직접 쓰면 lint 실패 |
| 9 | `XTabs` · `SegmentControl` | ~~`role="tablist"` 직접 구현 16곳/10파일~~ | **완료 (2026-12-22, 4-2단계)**. 보기를 바꾸는 탭은 새 `XTabs` 하나(md 40·sm 36, 좁은 화면 44, ←/→·Home/End, 선택 탭만 Tab 진입, 개수 표시), 값 고르기는 `SegmentControl`. 선택 표시는 둘 다 **테두리 강조**(노란 채움은 화면의 주요 행동 하나에만 · Cha 2026-12-22). 커뮤니티·프로젝트·MCP·이미지 시트·블로킹보드 5곳 이전, 셸 화면 탭은 같은 클래스. 예외(Vibe 대화 탭, 셸 문자열 탭)는 `scripts/check.mjs` TAB_EXCEPTIONS, 그 밖에 `role="tablist"`를 쓰면 lint 실패 |
| 10 | `<details>` 접기 | 49곳/20파일이 각자 스타일(`tree-summary`, `ws-fold`, `ie-card-more` …) | `XFaq`처럼 `XDisclosure` 하나로 |
| 11 | 진행 막대 | `role="progressbar"` 7곳/3파일 각자 구현 | `XProgress` |
| 12 | 통계 카드(라벨 + 큰 숫자 + 보조) | Workspace·Pricing 7곳 | `XStat` |
| 13 | 빈 상태("아직 … 없어요") | 6파일 각자 | `XEmpty` |
| 14 | 검색창 | ~~10곳/6파일~~ | 4-3단계에서 `XInput type="search"` + `icon` 슬롯으로 통일 (프로젝트·라이브러리·워크스페이스·플렉스보드) |

## 3순위 — 만들어 두고 안 쓰는 공용 부품

| # | 부품 | 상태 |
|---|---|---|
| 15 | ✅ `components/blocks/` 8개 | 정정(2026-12-21): 7개는 홈·랜딩·이미지 도구 화면이 직접 import해 쓰고 있었다(자동 import 이름이 아니라 경로 import라 처음 조사에서 빠짐). 안 쓰던 `ThumbnailRowList` 1개만 삭제 |
| 16 | 랜딩·가입·메뉴 소개 문구 | "AI로 영상 한 컷부터 작품까지", 히어로 컷 설명 등이 Landing·Signup·CommonMenu에 3~7벌 → `HeroCutCard`(15번) 재사용 |

## UI 라이브러리

| # | 후보 | 상태 |
|---|---|---|
| 17 | ✅ **UI 라이브러리 4개 → 1개** | 완료(2026-12-21): Nuxt UI(요금 계산기 1곳)를 Reka 슬라이더·토큰 클래스로 바꾸고 제거, PrimeVue(`/labs` 시험 1곳) 제거. 화면 47개 PC·모바일 스크린샷이 픽셀 단위로 같음. 전역 CSS 316KB → 136KB. lint가 `/labs` 밖의 다른 UI 라이브러리 사용을 막음 |

## 서비스 셸 틀

| # | 후보 | 상태 |
|---|---|---|
| 18 | ✅ **헤더·햄버거·계정 메뉴·푸터 → Vue 컴포넌트** | 완료(2026-12-21, 2단계 1부): `service.vue`가 DOM을 한 줄씩 만들던 헤더·스튜디오 드롭다운·도구 찾기·햄버거·계정 전환 메뉴·푸터를 `components/shell/ServiceHeader.vue`·`ServiceFooter.vue`·`ShellStudioSearch.vue`로 옮김. 메뉴 항목은 `data/nav.ts`, 스튜디오 목록은 `data/studio.ts` 한 곳. 안 쓰이던 옛 헤더 보정 함수 5개(`groupHeader`·`foldHeaderSecondary`·`ensureHeaderEntries`·`applyMenuTreeHeader`·`elRect`)도 삭제(셸 3,670줄 → 3,040줄). 화면 94장 픽셀 동일, 메뉴 열기·검색·Esc·계정 전환·언어·Q&A 동작 전후 동일 |
| 19 | ✅ **1208 뷰어 화면 파일의 숨겨진 자체 헤더·`XSideNav`** | 완료(2026-12-21, 2단계 2부): 화면 파일 20개에서 숨겨지던 `<XHeader>` 25곳·`XSideNav` 17곳, 화면 2개의 법적 `XFooter`를 걷어냄. `XHeader.vue`·`McpTopBar.vue` 삭제, 셸의 `wrapFooter`·`tryWrapFooterTail` 삭제. `/1208`은 `components/shell/ShellFrame.vue`로 `/service`와 같은 헤더·푸터를 붙인다. 스튜디오 라벨 함수는 `data/studio.ts`로 이동 |
| 20 | ✅ **셸 시간차 재실행·죽은 분기 정리, 래칫** | 1차 완료(2026-12-21, 3단계): 화면별 보강 함수가 DOM을 바꾸는지 전 화면에서 측정 → 첫 보강 뒤 다시 돌려도 바뀌는 것이 없어 `enhanceScreen` 시간차 재실행 5개 삭제(늦게 그려지는 화면은 기존 `stageObserver`가 한 번 보강). 헤더 높이 측정은 화면 전환 애니메이션 이동량을 빼고 잰다. `resolveDevice()`가 늘 `pc`라 안 돌던 모바일·태블릿 분기와 `watchMobileHeader`·`hideMobileAiDuplicates`·`updateNavOffset`·`applyMobileMotion`, 아무것도 안 바꾸던 `ensureLogoHome`·`removeSidebar`·`sidebarCategoryKey` 삭제. `McpSidebar`·`XSideNav`·`SIDE_NAV` 삭제. 조직 결제 안내·버튼 끄기(`ensureOrgBillingNotice`)는 `pc-15.vue`·`PricingPage.vue`로, 더 많은 도구 접기(`foldMoreTools`)는 `CommonMenuScreen`·`ProfileMenuScreen`·`ImageToolsScreen`으로 이동. lint에 셸 DOM 수정 예산(래칫) 추가. 셸 2,950줄 → 2,750줄. 화면 94장 픽셀 동일, 헤더·메뉴·푸터 동작 동일. 남은 것: `setupToolLayout`·`ensureStudioModes`·`ensureDeductionLine`·`ensureUiuxEntries`·`applyCommonFixes` |
| 21 | ✅ **셸 보정 규칙 → 화면 컴포넌트 (2차)** | 완료(2026-12-21, 3단계 2차): `applyCommonFixes`·`ensureUiuxEntries`·`remapRemovedHomeLinks`를 규칙 하나씩 전 화면에서 측정. 아무것도 안 바꾸던 규칙 5개(헤더 중복 제거·참조 안내 숨김·SeedAudio 제거 2개·MCP 링크) 삭제. 나머지는 화면 쪽으로: 결과 아래 저장·공유 줄 → `ResultShareBar.vue`(8·11·16·39, 셸은 `data-uiux` 클릭만 받음), 셸이 늘 지우던 `CommunityShareButton` 삭제, 46 안내 열 삭제, 시작 화면·참조 영역·가져오기·모델 버튼 클래스는 해당 컴포넌트에, 없어진 03 화면 링크는 01·13으로 원본 수정. `applyCommonFixes`·`remapRemovedHomeLinks` 함수 삭제. 셸 2,750줄 → 2,652줄. PC 47장 픽셀 동일, 모바일은 글자 가장자리 차이만, 옮긴 버튼 동작·링크 동일. 남은 것: `setupToolLayout`·`ensureStudioModes`(도구 패널 `openOperatingTool`과 묶여 있음)·`ensureDeductionLine` |
| 22 | ✅ **셸 보정 규칙 → 화면 컴포넌트 (3차)** | 완료(2026-12-21, 3단계 3차): 도구 화면 3열 배치(`setupToolLayout`)를 이미지 생성(`ImageGenScreen`)·영상 생성(`VideoGenScreen` 3상태) 템플릿에 그대로 넣음 — 셸이 지우던 생성 기록 목록은 원본에서 삭제, 오른쪽 결과 열은 `ProjectResultArea.vue`·`ResultActions.vue`. 차감 안내 줄은 `DeductionLine.vue`로 생성 버튼 위에(10·11·13·14·34), 메뉴 화면 4·5 에셋 카드에 잘못 붙던 것은 없어짐. 모드 탭은 `shell/StudioModeBar.vue`를 화면 파일이 두고(7·8·9·10·12·13·14·16·41·42), 셸은 `studio-ctx.ts`로 현재 모드·선택 동작만 준다. 작업 도구 패널은 `shell/OperatingToolPanel.vue`(문자열 HTML·직접 이벤트 연결 삭제), 입력 칸 정본은 `data/operating-tools.ts`. 안 쓰던 `TOOL_KO_LABEL` 삭제. 셸 2,652줄 → 2,242줄. 화면 94장 중 4·5(오작동 제거)만 다르고 나머지 픽셀 동일, 모드 탭·도구 패널·생성·결과 버튼 동작 동일. /1208 뷰어의 이미지·영상 생성도 이제 /service와 같은 3열로 보인다(모드 탭은 셸 안에서만) |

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
