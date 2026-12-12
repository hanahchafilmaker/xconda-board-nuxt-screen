# Xconda 컴포넌트 카탈로그 (Storybook)

본체(Nuxt `/service`)와 분리된 컴포넌트 카탈로그. 컴포넌트는 `../app/components/`에서
그대로 가져오며, 본체 번들에는 포함되지 않는다. 본체 `package.json`도 건드리지 않는다.

## 여는 방법

```bash
cd ~/workspace/ui-preview/catalog
npm install          # 최초 1회
npm run storybook    # 개발 서버 http://localhost:6006
```

정적 빌드:

```bash
npm run build-storybook
# 산출물: catalog/storybook-static/ (index.html)
cd storybook-static && python3 -m http.server 6007
# http://localhost:6007
```

## 구성 (스토리 23개)

- 기초/디자인 토큰 — 색상, 타이포그래피, 라운드·간격
- 컴포넌트/버튼 위계 — 주요·보조·텍스트, shadcn Button 변형
- 컴포넌트/도구 카드 · 아이콘 — 도구 23종 대표 색, 아이콘 변형
- 컴포넌트/드롭다운 · 세그먼트 — 모델 선택, 검색, 세그먼트·칩 라디오(비활성 포함)
- 컴포넌트/계산기 · 타임라인 · 다운로드 — 요금 계산기, 영상 구간 편집(PC·모바일), 다운로드 카드
- 컴포넌트/로고 · 오브 · 빔 — 로고 마크, 생각 오브 4종, 테두리 빔, 로더
- 패턴/에이전트 패널 — 제작 모드, 질문 모드 (내부 상태 전이는 패널에서 요청 전송)
- 패턴/상태 — 빈 · 오류 · 로딩

## 구현 메모

- Storybook 11 + `@storybook/vue3-vite`, Vite 8. Histoire와 비교해 Storybook 선택:
  Cha가 지정한 도구이고, 상태별 스토리·뷰포트·정적 빌드 생태계가 표준이라 팀 공유에 유리.
  대신 무겁다(정적 산출물 약 7.4MB, iframe 청크 gzip 415KB) — 본체와 분리돼 있어
  서비스 번들에는 영향 없음.
- Nuxt 자동 임포트 재현: `@nuxt/ui/vite` 플러그인(autoImport vue) + 공용 컴포넌트 전역 등록
  (`.storybook/preview.ts`), `#imports` 최소 스텁 (`.storybook/nuxt-imports-stub.ts`).
- 전역 CSS는 본체와 동일 파일(`tailwind.css` 토큰 정본, `main.css`, `agent-fx.css`)을 임포트.
- 새 스토리 추가: `stories/*.stories.ts`에 파일 추가 후 재빌드.
