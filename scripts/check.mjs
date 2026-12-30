#!/usr/bin/env node
// 정적 검사 (npm run lint) — 새 의존성 없이 Node만으로 도는 레포 규칙 검사.
//
// 오류(실패): 화면 파일 수·레지스트리 정합, img alt 누락,
//             아이콘만 있는 버튼의 aria-label/title 누락, 로케일 키 불일치
// 경고(통과): 하드코딩 색상(hex — rgb/rgba 그림자 등은 정상 사용이라 제외), console.log
//             --strict (또는 LINT_STRICT=1) 를 주면 경고도 실패로 친다.
//             기존 하드코딩 색상이 남아 있어 기본값은 경고다. 토큰(--x-*)으로
//             옮길 때마다 경고 수가 줄어드는 래칫으로 쓴다.
//
// CSS 파일(app/assets/css/*)은 토큰 정의처라 색상 검사에서 제외한다.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const strict = process.argv.includes('--strict') || process.env.LINT_STRICT === '1'

const errors = []
const warnings = []
const notes = []

function walk(dir, exts, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name)
    if (entry.isDirectory()) walk(p, exts, out)
    else if (exts.some((e) => entry.name.endsWith(e))) out.push(p)
  }
  return out
}

const rel = (p) => relative(root, p)
const lineOf = (text, index) => text.slice(0, index).split('\n').length

// ── 1. 화면 파일: pc × 01~47 = 47 ────────────────────────────────────
// 태블릿·모바일 전용 화면은 삭제하고 PC 화면을 반응형으로 쓴다 (Cha 2026-12-19).
const DEVICES = ['pc']
const SCREEN_COUNT = 47
const screenDir = join(root, 'app/components/viewer-1208')
const screenFiles = existsSync(screenDir)
  ? readdirSync(screenDir).filter((f) => f.endsWith('.vue'))
  : []

for (const device of DEVICES) {
  for (let n = 1; n <= SCREEN_COUNT; n++) {
    const name = `${device}-${String(n).padStart(2, '0')}.vue`
    if (!screenFiles.includes(name)) {
      errors.push(`화면 파일 없음: app/components/viewer-1208/${name}`)
    }
  }
}
for (const f of screenFiles) {
  if (!/^(pc|ta|mo)-(0[1-9]|[1-3]\d|4[0-7])\.vue$/.test(f)) {
    errors.push(`규칙 밖 화면 파일: app/components/viewer-1208/${f} (pc-01~47만 허용)`)
  }
}
notes.push(`화면 파일 ${screenFiles.length}개 (기대 ${DEVICES.length * SCREEN_COUNT}개)`)

// ── 2. 레지스트리(app/data/viewer-screens.ts) 정합 ───────────────────
const registryPath = join(root, 'app/data/viewer-screens.ts')
if (!existsSync(registryPath)) {
  errors.push('레지스트리 없음: app/data/viewer-screens.ts')
} else {
  const registry = readFileSync(registryPath, 'utf8')

  const imports = [...registry.matchAll(/from '~\/components\/viewer-1208\/((?:pc|ta|mo)-\d{2})\.vue'/g)]
    .map((m) => m[1])
  if (imports.length !== DEVICES.length * SCREEN_COUNT) {
    errors.push(`레지스트리 import ${imports.length}개 (기대 ${DEVICES.length * SCREEN_COUNT}개)`)
  }
  if (new Set(imports).size !== imports.length) {
    errors.push('레지스트리 import에 중복이 있음')
  }
  for (const device of DEVICES) {
    for (let n = 1; n <= SCREEN_COUNT; n++) {
      const id = `${device}-${String(n).padStart(2, '0')}`
      if (!imports.includes(id)) errors.push(`레지스트리에 import 없음: ${id}.vue`)
    }
  }

  // 기준 목록(screenDefs) 하나에서 기기별 목록을 파생한다.
  // n 순서·제목·기기 컴포넌트 3종이 각 행에 있어야 한다.
  const block = registry.match(/const screenDefs: ScreenDef\[\] = \[([\s\S]*?)\n\]/)?.[1]
  if (!block) {
    errors.push('레지스트리에서 screenDefs 기준 목록을 찾지 못함')
  } else {
    const entries = [...block.matchAll(/\{\s*n:\s*(\d+),\s*title:\s*"([^"]*)",\s*pc:\s*(\w+)\s*\}/g)]
      .map((m) => ({ n: Number(m[1]), title: m[2], pc: m[3] }))
    if (entries.length !== SCREEN_COUNT) {
      errors.push(`screenDefs 항목 ${entries.length}개 (기대 ${SCREEN_COUNT}개)`)
    }
    entries.forEach((entry, i) => {
      if (entry.n !== i + 1) errors.push(`screenDefs ${i + 1}번째 항목의 n이 ${entry.n} (순서 어긋남)`)
      if (!entry.title.trim()) errors.push(`screenDefs n=${entry.n} 제목이 비어 있음`)
      const pad = String(entry.n).padStart(2, '0')
      if (entry.pc !== `Pc${pad}`) {
        errors.push(`screenDefs n=${entry.n} 화면 컴포넌트 불일치: ${entry.pc}`)
      }
    })
  }
}

// ── 3. Vue 파일: img alt · 아이콘 버튼 라벨 · 하드코딩 색상 ──────────
const vueFiles = walk(join(root, 'app'), ['.vue'])
let imgCount = 0
let hardColorTotal = 0
const hardColorFiles = []

for (const file of vueFiles) {
  const text = readFileSync(file, 'utf8')

  for (const m of text.matchAll(/<img\b[^>]*>/gs)) {
    imgCount++
    if (!/\b:?alt\s*=/.test(m[0])) {
      errors.push(`${rel(file)}:${lineOf(text, m.index)} <img>에 alt 없음`)
    }
  }

  // 날 <button>과 공통 버튼 부품(XButton·XIconButton·XMenuItem·XHitArea·XTextButton) 모두 검사.
  // 부품 정의 안의 <slot />은 쓰는 화면이 내용을 채우므로 제외한다.
  for (const m of text.matchAll(/<(button|XButton|XIconButton|XMenuItem|XHitArea|XTextButton)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
    const [, , attrs, inner] = m
    if (/aria-label/.test(attrs) || /\btitle\s*=/.test(attrs)) continue
    if (/<slot\b/.test(inner)) continue
    if (inner.includes('{{')) continue // 보간 텍스트가 라벨 역할
    const textOnly = inner
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, '')
      .trim()
    if (!textOnly) {
      errors.push(
        `${rel(file)}:${lineOf(text, m.index)} 아이콘만 있는 <button>에 aria-label/title 없음`,
      )
    }
  }

  // 화면 제목 위계 (2026-12-20 통일): <h1>은 공통 .x-h1(화면 제목) 또는
  // .x-display(히어로)만 쓴다. 크기·굵기를 직접 주면 화면마다 위계가 어긋난다.
  for (const m of text.matchAll(/<h1\b([^>]*)>/g)) {
    if (!/(?<![:\w-])class="[^"]*\bx-(?:h1|display)\b/.test(m[1])) {
      errors.push(`${rel(file)}:${lineOf(text, m.index)} <h1>에 x-h1/x-display 클래스 없음 (화면 제목 위계 통일)`)
    }
  }

  const colors = text.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []
  if (colors.length) {
    hardColorTotal += colors.length
    hardColorFiles.push(`${rel(file)} ${colors.length}건`)
  }
}
notes.push(`<img> ${imgCount}개 alt 검사 (Vue 파일 ${vueFiles.length}개)`)
if (hardColorTotal) {
  warnings.push(
    `하드코딩 색상 ${hardColorTotal}건 (${hardColorFiles.length}개 파일) — 토큰(--x-*) 사용 권장: ${hardColorFiles.join(', ')}`,
  )
}

// ── 4. console.log (경고) ────────────────────────────────────────────
let consoleCount = 0
for (const file of walk(join(root, 'app'), ['.vue', '.ts'])) {
  const text = readFileSync(file, 'utf8')
  consoleCount += (text.match(/console\.log\(/g) ?? []).length
}
if (consoleCount) warnings.push(`console.log ${consoleCount}건 (app/ 안)`)

// ── 5. 로케일 키 정합 (en/ja/zh) ─────────────────────────────────────
const localeDir = join(root, 'app/locales')
if (existsSync(localeDir)) {
  const locales = {}
  for (const f of readdirSync(localeDir).filter((f) => f.endsWith('.json'))) {
    try {
      locales[f] = new Set(Object.keys(JSON.parse(readFileSync(join(localeDir, f), 'utf8'))))
    } catch {
      errors.push(`로케일 JSON 파싱 실패: app/locales/${f}`)
    }
  }
  const [first, ...rest] = Object.entries(locales)
  if (first) {
    notes.push(`로케일 ${Object.keys(locales).join('/')} 각 ${first[1].size}키`)
    for (const [name, keys] of rest) {
      const missing = [...first[1]].filter((k) => !keys.has(k))
      const extra = [...keys].filter((k) => !first[1].has(k))
      if (missing.length || extra.length) {
        errors.push(
          `로케일 키 불일치 ${name}: ${first[0]} 대비 누락 ${missing.length}개·추가 ${extra.length}개`,
        )
      }
    }
  }
}

// ── 6. @click 예산 ───────────────────────────────────────────────────
// 기준: 화면 파일(viewer-1208)당 @click 핸들러 16개 이하, 공용 컴포넌트
// 50개 이하, app 전체 총량 660개 이하 (2026-12-13 확정).
// 넘는 화면은 주 행동 하나만 남기고 보조 액션을 더보기 메뉴로 접거나,
// 반복 핸들러를 컨테이너 위임·v-for 데이터 구동으로 합친다.
const CLICK_CAPS = { screen: 16, component: 50, total: 660 }
let clickTotal = 0
for (const file of vueFiles) {
  const count = (readFileSync(file, 'utf8').match(/@click/g) ?? []).length
  clickTotal += count
  const isScreen = rel(file).startsWith('app/components/viewer-1208/')
  const cap = isScreen ? CLICK_CAPS.screen : CLICK_CAPS.component
  if (count > cap) {
    errors.push(`${rel(file)} @click ${count}개 (상한 ${cap}개) — 더보기로 접거나 핸들러를 합칠 것`)
  }
}
if (clickTotal > CLICK_CAPS.total) {
  errors.push(`@click 총량 ${clickTotal}개 (예산 ${CLICK_CAPS.total}개)`)
}
notes.push(`@click 총 ${clickTotal}개 (예산 ${CLICK_CAPS.total}개, 화면당 상한 ${CLICK_CAPS.screen}개)`)

// ── 6-2. 셸 DOM 수정 예산 (2026-12-21, 로드맵 3단계) ───────────────────
// service.vue가 화면을 띄운 뒤 DOM을 직접 만들고·지우고·고치는 곳을 더 늘리지 않는다.
// 셸이 하던 일을 화면 컴포넌트로 옮기면 숫자가 줄어든다 → 그때 아래 예산도 같이 낮춘다(래칫).
// 시간차 재실행(setTimeout으로 enhanceScreen 다시 부르기)은 0개를 유지한다.
const SHELL_FILE = join(root, 'app/pages/service.vue')
const SHELL_BUDGET = {
  'document.createElement': { re: /document\.createElement\(/g, max: 20 },
  innerHTML: { re: /\.innerHTML/g, max: 4 },
  '.remove()': { re: /\.remove\(\)/g, max: 13 },
  '.style.': { re: /\.style\./g, max: 34 },
  querySelector: { re: /querySelector/g, max: 96 },
  '시간차 재실행': { re: /setTimeout\(\s*\(\)\s*=>\s*enhanceScreen/g, max: 0 },
  줄: { lines: true, max: 2223 },
}
if (existsSync(SHELL_FILE)) {
  const shellText = readFileSync(SHELL_FILE, 'utf8')
  const shellParts = []
  for (const [name, { re, lines, max }] of Object.entries(SHELL_BUDGET)) {
    const count = lines ? shellText.split('\n').length - 1 : (shellText.match(re) ?? []).length
    if (count > max) errors.push(`service.vue ${name} ${count}개 (예산 ${max}개) — 화면 컴포넌트에서 처리하고 셸 DOM 수정은 늘리지 말 것`)
    else if (count < max) notes.push(`service.vue ${name} ${count}개로 줄었어요 — scripts/check.mjs의 SHELL_BUDGET도 ${count}로 낮출 것`)
    shellParts.push(`${name} ${count}`)
  }
  notes.push(`셸 DOM 수정: ${shellParts.join(', ')}`)
}

// ── 6-3. 모달은 XModal 하나 (2026-12-22, 로드맵 4-1단계) ────────────────
// 딤+카드 모달은 common/XModal.vue로만 만든다 (크기 sm·md·lg·xl, sheet, Esc·포커스·Tab 순환 내장).
// 아래는 모달이 아닌 예외: 전체 화면 뷰어·편집 서랍·패널 안 시트·셸이 띄우는 도구 패널.
// 여기 없는 파일에 aria-modal을 새로 쓰면 실패한다. 예외를 XModal로 옮기면 목록에서 지운다.
const MODAL_EXCEPTIONS = {
  'app/components/ReferenceLightbox.vue': '전체 화면 사진 뷰어',
  'app/components/PublicCutLightbox.vue': '전체 화면 영상 뷰어',
  'app/components/blocking/BlockingBoardWorkbench.vue': '내보내기 서랍(작업대 전체를 덮는 패널)',
  'app/components/VibePanel.vue': 'Vibe 패널 안의 설정·라이브러리 시트(패널 밖으로 못 나감)',
  'app/pages/1208.vue': '시안 크게 보기 오버레이',
  'app/pages/service.vue': '셸 도구 패널·사이드 패널 (+ 열린 다이얼로그 찾기 셀렉터)',
}
for (const file of walk(join(root, 'app'), ['.vue', '.ts'])) {
  const relPath = relative(root, file).split(sep).join('/')
  if (relPath === 'app/components/common/XModal.vue' || MODAL_EXCEPTIONS[relPath]) continue
  const text = readFileSync(file, 'utf8')
  if (/aria-modal/.test(text)) errors.push(`${relPath}: 모달을 직접 만들지 말고 <XModal>을 쓸 것 (예외면 scripts/check.mjs MODAL_EXCEPTIONS에 이유와 함께 추가)`)
}
for (const exc of Object.keys(MODAL_EXCEPTIONS)) {
  if (!existsSync(join(root, exc)) || !/aria-modal/.test(readFileSync(join(root, exc), 'utf8'))) notes.push(`MODAL_EXCEPTIONS의 ${exc}에 이제 aria-modal이 없어요 — 목록에서 지울 것`)
}

// ── 6-4. 탭은 XTabs 하나 (2026-12-22, 로드맵 4-2단계) ──────────────────
// 보기를 바꾸는 탭은 common/XTabs.vue로만 만든다 (선택 = 테두리 강조, ←/→·Home/End, 선택 탭만 Tab 진입).
// 값을 고르는 2~3지선다는 SegmentControl. 아래는 예외(이유와 함께). 그 밖에 role="tablist"를 쓰면 실패한다.
const TAB_EXCEPTIONS = {
  'app/components/VibePanel.vue': '열린 대화 탭(닫기 X·새 탭 버튼이 붙은 브라우저식 탭)',
  'app/pages/service.vue': '셸이 문자열로 그리는 화면 탭 — 클래스는 x-tabs/x-tab으로 같은 모양 (셸 이전 때 XTabs로)',
}
for (const file of walk(join(root, 'app'), ['.vue', '.ts'])) {
  const relPath = relative(root, file).split(sep).join('/')
  if (relPath === 'app/components/common/XTabs.vue' || TAB_EXCEPTIONS[relPath]) continue
  if (/role="tablist"|role: 'tablist'/.test(readFileSync(file, 'utf8'))) errors.push(`${relPath}: 탭을 직접 만들지 말고 <XTabs>를 쓸 것 (예외면 scripts/check.mjs TAB_EXCEPTIONS에 이유와 함께 추가)`)
}

// ── 6-5. 글 입력칸은 XInput · XTextarea · XSelect (2026-12-22, 로드맵 4-3단계) ──
// 한 줄 = XInput, 여러 줄 = XTextarea, 고르기 = XSelect(설명·검색이 있는 목록은 SelectMenu).
// 같은 면·테두리·높이(PC 36 · 좁은 화면 44)·노란 포커스·빨간 오류. 체크박스·슬라이더·파일·날짜는 대상이 아니다.
// 아래는 예외(이유와 함께). 그 밖에 <input>(글)·<textarea>·<select>를 직접 쓰면 실패한다.
const FIELD_EXCEPTIONS = {
  'app/components/VideoGenScreen.vue': '프롬프트 작성기 — 입력칸 안에 첨부·생성 버튼이 겹쳐 앉는 큰 작성 영역',
  'app/components/tools/ImageGenScreen.vue': '프롬프트 작성기 (위와 같음)',
  'app/components/common/XStartFlow.vue': '시작 화면 프롬프트 작성기 (위와 같음)',
  'app/components/VibePanel.vue': '에이전트 대화 입력·모델 고르기 — 채팅 작성기 모양',
  'app/components/EditCommandBar.vue': '편집 명령 막대 — 버튼과 한 덩어리인 작성기',
  'app/components/shell/ShellStudioSearch.vue': '메뉴 안 도구 찾기 — 메뉴 디자인에 묻힌 검색줄',
  'app/components/McpCopyField.vue': '복사 상자 — 테두리 없는 읽기 전용 주소 + 복사 버튼이 한 상자',
  'app/pages/service.vue': '셸이 문자열로 그리는 화면 — 셸 대화창 입력은 x-field 클래스로 같은 모양',
  'app/components/blocking/': '블로킹보드 편집기 — 작은 숫자·좌표 칸이 빽빽한 전문 도구 (별도 단계에서 정리)',
  'app/components/ui/': 'shadcn 원본 (XInput 바탕)',
}
const FIELD_RE = /<(?:textarea|select)\b|<input\b(?![^>]*\btype="(?:checkbox|radio|range|file|date|color|hidden)")/g
for (const file of walk(join(root, 'app'), ['.vue'])) {
  const relPath = relative(root, file).split(sep).join('/')
  if (/^app\/components\/common\/X(Input|Textarea|Select)\.vue$/.test(relPath)) continue
  if (Object.keys(FIELD_EXCEPTIONS).some(k => k.endsWith('/') ? relPath.startsWith(k) : relPath === k)) continue
  const text = readFileSync(file, 'utf8')
  for (const m of text.matchAll(FIELD_RE)) errors.push(`${relPath}:${lineOf(text, m.index)} 글 입력칸을 직접 만들지 말고 <XInput>·<XTextarea>·<XSelect>를 쓸 것 (예외면 scripts/check.mjs FIELD_EXCEPTIONS에 이유와 함께 추가)`)
}

// ── 6-6. 버튼 높이는 size로만 (2026-12-30) ──────────────────────────────
// XButton 높이 = size: xs 28 · sm 32 · md 36(기본) · lg 40, 아이콘만 = icon-xs·icon-sm·icon·icon-lg.
// class에 한 줄 버튼 높이(h-6~h-14, h-[34px] 등)를 직접 쓰면 실패한다. 카드형 큰 버튼(h-16 이상)은 대상이 아니다.
const BTN_TAG = /<XButton\b((?:"[^"]*"|'[^']*'|[^>"'])*)>/g
const BTN_HEIGHT = /(?<![\w-])(?:min-h|max-h|h|size)-(?:(?:[6-9]|1[0-4])(?:\.5)?(?![\w.])|\[[1-5]?\d(?:\.\d+)?px\]|\(--x-h-[1-5]?\d\))/
for (const file of walk(join(root, 'app'), ['.vue'])) {
  const text = readFileSync(file, 'utf8')
  for (const m of text.matchAll(BTN_TAG)) {
    for (const c of m[1].matchAll(/(?<![\w-])class="([^"]*)"/g)) {
      const hit = c[1].match(BTN_HEIGHT)
      if (hit) errors.push(`${relative(root, file).split(sep).join('/')}:${lineOf(text, m.index)} XButton 높이를 class(${hit[0]})로 정하지 말고 size="xs|sm|md|lg"(아이콘만이면 icon-*)를 쓸 것`)
    }
  }
}

// ── 7. UI 라이브러리 하나 (2026-12-21) ─────────────────────────────────
// 화면은 common/X* 공통 부품(바탕: shadcn-vue·Reka)만 쓴다. Nuxt UI·PrimeVue 등
// 다른 UI 라이브러리를 다시 들이지 않는다.
const OTHER_UI = /from ['"](?:@nuxt\/ui|primevue|@primevue\/[^'"]+|@primeuix\/[^'"]+|vuetify|element-plus|naive-ui|ant-design-vue|quasar)['"]|<U(?:Card|Button|Slider|Modal|Input|Select|Table|Tabs|Badge|Alert|Form)[\s>]/
for (const file of walk(join(root, 'app'), ['.vue', '.ts', '.js', '.css'])) {
  const r = rel(file)
  const text = readFileSync(file, 'utf8')
  const m = text.match(OTHER_UI) || (r.endsWith('.css') && text.match(/@import ['"](?:@nuxt\/ui|primevue)/))
  if (m) errors.push(`${r}:${lineOf(text, m.index)} 다른 UI 라이브러리 사용 (${m[0].trim()}) — common/X* 공통 부품을 쓸 것 (README "UI 부품 고르는 순서")`)
}

// ── 8. 토큰·컴포넌트 통일 래칫 (2026-12-22) ───────────────────────────
// 화면(.vue)에서 셋을 센다. 파일마다 기준값(scripts/ui-baseline.json)보다 늘면 오류.
//   hex   : 색을 #hex로 직접 씀 → --x-* 토큰
//   px    : h-[42px] 같은 고정 크기 → 토큰 간격·컴포넌트 기본 크기
//   button: XButton 대신 날 <button> → XButton(·XChip·XIconButton). 메뉴 항목·탭 같은
//           역할 버튼은 공통 부품 안(common/)에서만 허용
// 줄이면 `node scripts/check.mjs --update-baseline`로 기준값을 낮춘다(늘리는 갱신은 거부).
const UI_METRICS = {
  hex: /#[0-9a-fA-F]{3,8}\b/g,
  px: /\b(?:min-|max-)?[hw]-\[[0-9.]+px\]/g,
  button: /<button\b/g,
  // field : 날 <select>·<textarea>·글자 <input> → XSelect·XTextarea·XInput (슬라이더·체크박스·파일 등은 제외)
  field: /<(?:select|textarea)\b|<input\b(?![^>]*type="(?:range|checkbox|radio|file|hidden|color)")/g,
}
const baselinePath = join(root, 'scripts/ui-baseline.json')
const baseline = existsSync(baselinePath) ? JSON.parse(readFileSync(baselinePath, 'utf8')) : {}
const current = {}
const totals = { hex: 0, px: 0, button: 0, field: 0 }
for (const file of vueFiles) {
  const r = rel(file).split(sep).join('/')
  if (r.startsWith('app/components/common/')) continue
  const text = readFileSync(file, 'utf8')
  const row = {}
  for (const [k, re] of Object.entries(UI_METRICS)) {
    const n = (text.match(re) ?? []).length
    if (n) { row[k] = n; totals[k] += n }
  }
  if (Object.keys(row).length) current[r] = row
}
const grew = []
for (const [r, row] of Object.entries(current)) {
  for (const [k, n] of Object.entries(row)) {
    const base = baseline[r]?.[k] ?? 0
    if (n > base) grew.push(`${r} ${k} ${base}→${n}`)
  }
}
if (process.argv.includes('--update-baseline')) {
  if (grew.length && existsSync(baselinePath)) {
    console.log(`기준값을 올리는 갱신은 거부: ${grew.join(', ')}`)
    process.exit(1)
  }
  const sorted = Object.fromEntries(Object.entries(current).sort(([a], [b]) => a.localeCompare(b)))
  writeFileSync(baselinePath, `${JSON.stringify(sorted, null, 2)}\n`)
  console.log(`ui-baseline 갱신: hex ${totals.hex} · px ${totals.px} · button ${totals.button} · field ${totals.field}`)
  process.exit(0)
}
for (const g of grew) errors.push(`통일 래칫: ${g} (토큰·공통 부품을 쓸 것)`)
notes.push(`통일 남은 수: hex ${totals.hex} · px ${totals.px} · 날 button ${totals.button} · 날 입력칸 ${totals.field}`)

// ── 결과 ─────────────────────────────────────────────────────────────
for (const note of notes) console.log(`  ${note}`)
for (const warning of warnings) console.log(`⚠ ${warning}`)
for (const error of errors) console.log(`✗ ${error}`)

const failed = errors.length > 0 || (strict && warnings.length > 0)
if (failed) {
  console.log(
    `\nlint 실패: 오류 ${errors.length}건, 경고 ${warnings.length}건${strict ? ' (--strict)' : ''}`,
  )
  process.exit(1)
}
console.log(`\nlint 통과: 오류 0건, 경고 ${warnings.length}건`)
