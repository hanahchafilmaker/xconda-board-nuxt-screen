<!-- Vibe AI 에이전트 패널 ('AI에게 제작 맡기기' 진입점이 여는 실행 패널).
     /1208 핸드오프 뷰어와 /service 프로토타입이 공유한다.
     에이전트 흐름: 요청 → 계획(도구 호출 로그) → 견적(유효 10분) → 승인 시 차감 →
     생성 중(중지·방향 수정 가능) → 완료(라이브러리 저장) / 실패 시 환불 후 재시도 (결정 68). 중지하면 남은 작업만 취소되고 환불은 약속하지 않는다.
     질문 입력은 답변만 하고 견적 카드를 띄우지 않는다.
     실제 MCP 연동이 아니라 목업 시뮬레이션이다. 부모는 open/context만 넘기고,
     결과 액션의 화면 이동은 navigate(screenN) 이벤트로 부모가 처리한다.
     진행 중·완료 상태에서는 패널을 닫았다 열어도 상태를 유지한다(작업 계속). -->
<template>
  <!-- Reka UI Drawer: PC는 우측 드로어(오른쪽 스와이프로 닫힘), 모바일은 바텀시트(아래 스와이프).
       포털 대상을 컴포넌트 자리(셸 안)로 둬서 /service의 언어 MutationObserver 범위를 벗어나지 않는다. -->
  <div ref="portalHost" class="vibe-portal-host" />
  <DrawerRoot v-if="portalReady" :open="open" :swipe-direction="isMobile ? 'down' : 'right'" @update:open="onOpenChange">
    <DrawerPortal :to="portalHost">
      <DrawerOverlay class="vibe-backdrop" />
      <DrawerContent class="vibe-panel" :class="{ 'vibe-panel-sheet': isMobile }" aria-label="Vibe AI 에이전트 패널">
        <DrawerHandle v-if="isMobile" class="vibe-handle" aria-label="패널 끌어서 닫기" />
        <motion.div
          class="vibe-inner"
          :initial="{ opacity: 0, x: isMobile ? 0 : 28, y: isMobile ? 28 : 0 }"
          :animate="{ opacity: 1, x: 0, y: 0 }"
          :transition="{ type: 'spring', stiffness: 320, damping: 30 }"
        >
          <div class="vibe-head">
            <div class="vibe-title">
              <span class="vibe-title-icon"><XcondaLogoMark :size="17" animated :loading="stage === 'planning' || stage === 'running'" /></span>
              <span>AI 제작하기</span>
              <span class="vibe-conn"><i class="vibe-dot" />에이전트 연결됨</span>
            </div>
            <div class="vibe-head-btns">
              <button type="button" class="vibe-mini" @click="resetPanel">새 작업</button>
              <button type="button" class="vibe-mini vibe-mini-icon" aria-label="패널 닫기" @click="$emit('close')"><X :size="15" /></button>
            </div>
          </div>

          <!-- 하나의 입구, 두 모드: 질문(챗봇)과 제작(에이전트)을 같은 패널에서 전환한다.
               전환해도 대화 맥락은 그대로 이어진다. -->
          <div class="vibe-modebar">
            <div class="vibe-mode" role="radiogroup" aria-label="AI 모드">
              <button
                type="button"
                role="radio"
                :aria-checked="mode === 'question'"
                :class="{ active: mode === 'question' }"
                @click="setMode('question')"
              >질문</button>
              <button
                type="button"
                role="radio"
                :aria-checked="mode === 'create'"
                :class="{ active: mode === 'create' }"
                @click="setMode('create')"
              >제작</button>
            </div>
            <p class="vibe-mode-note">{{ mode === 'question' ? '궁금한 점을 물어보세요. 크레딧은 차감되지 않아요.' : '만들고 싶은 장면을 적어보세요. 계획과 견적을 먼저 보여드려요.' }}</p>
          </div>

          <div ref="bodyRef" class="vibe-body">
            <div class="vibe-context">
              <p class="vibe-context-label">지금 보고 있는 화면</p>
              <p class="vibe-context-title">{{ context }}</p>
              <p class="vibe-context-note">질문에는 바로 답하고, 제작 요청은 계획과 견적을 먼저 보여드려요. 승인하기 전에는 크레딧이 차감되지 않아요.</p>
              <div class="vibe-chips"><span>선택 컷 1개</span><span v-if="attachedRefs.length"><span>레퍼런스</span> <span>{{ attachedRefs.length }}</span><span>개</span></span><span v-else>레퍼런스 없음</span><span>16:9 · 8초</span></div>
            </div>

            <!-- 진행 단계 스테퍼: 계획 → 견적 → 승인 → 생성 중 → 완료 -->
            <ol v-if="stage !== 'idle'" class="vibe-stepper" aria-label="에이전트 진행 단계">
              <li
                v-for="(s, i) in stepDefs"
                :key="s.key"
                :class="{ done: stepIndex > i, current: stepIndex === i, failed: (stage === 'failed' || stage === 'stopped') && i === 3 }"
                :aria-current="stepIndex === i ? 'step' : undefined"
              >
                <span class="vibe-step-dot">
                  <Check v-if="stepIndex > i" :size="11" />
                  <LoaderCircle v-else-if="stepIndex === i && (stage === 'planning' || stage === 'running')" :size="11" class="vibe-spin" />
                  <span v-else>{{ i + 1 }}</span>
                </span>
                <span class="vibe-step-label">{{ s.label }}</span>
                <span v-if="stepTimes[s.key]" class="vibe-step-time">{{ stepTimes[s.key] }}</span>
              </li>
            </ol>

            <!-- 대화 -->
            <div v-if="messages.length" class="vibe-chat" aria-live="polite">
              <div v-for="(m, i) in messages" :key="i" class="vibe-msg" :class="m.role">
                <span v-if="m.role === 'agent'" class="vibe-msg-avatar"><Sparkles :size="12" /></span>
                <p>{{ m.text }}<span v-if="m.streaming" class="vibe-stream-cursor" aria-hidden="true" /></p>
              </div>
            </div>

            <!-- 후속 제안 칩 (Streaming Text 패턴) -->
            <div v-if="followUps.length && stage !== 'planning' && stage !== 'running'" class="vibe-followups" aria-label="후속 제안">
              <span class="vibe-followups-label">후속 제안</span>
              <button v-for="f in followUps" :key="f" type="button" class="vibe-followup-chip" @click="submitRequest(f)">{{ f }}</button>
            </div>

            <!-- 픽셀 그리드 로더 + 경과 시간 (Loading State 패턴) -->
            <!-- AI 포인터 (VIBE-U04): 다음에 누를 곳을 가리키는 표시. 확장 연동 시 실제 버튼 위치로 이동 -->
            <p v-if="stage === 'planning' || stage === 'running'" class="vibe-ai-pointer" role="status"><MousePointer2 :size="13" aria-hidden="true" /><span>AI가 다음 단계를 준비하고 있어요</span></p>
            <div v-if="stage === 'planning' || stage === 'running' || streamingAnswer" class="vibe-pixel-loader" role="status" aria-label="작업 진행 중">
              <span class="vibe-pixel-grid" aria-hidden="true"><i v-for="n in 16" :key="n" :style="{ animationDelay: ((n - 1) % 4) * 0.12 + Math.floor((n - 1) / 4) * 0.18 + 's' }" /></span>
              <span class="vibe-pixel-label">{{ streamingAnswer ? '답변 작성 중' : stage === 'planning' ? '계획 세우는 중' : genStep }}</span>
              <span class="vibe-pixel-elapsed">{{ elapsedLabel }}</span>
            </div>

            <!-- 예시 칩: 제작 요청 / 질문 분기 -->
            <div v-if="stage === 'idle'" class="vibe-examples">
              <template v-if="mode === 'create'">
              <p class="vibe-examples-label">제작 요청 예시</p>
              <div class="vibe-suggest">
                <button type="button" class="vibe-sug" @click="submitRequest(CREATE_EXAMPLES[0])">
                  <strong>8초 영상 만들기</strong><span>계획과 견적을 먼저 확인하고 승인하면 생성해요</span>
                </button>
                <button type="button" class="vibe-sug" @click="submitRequest(CREATE_EXAMPLES[1])">
                  <strong>컷 3개로 나눠 스토리보드 만들기</strong><span>현재 장면을 기준으로 구도를 먼저 잡아요</span>
                </button>
              </div>
              </template>
              <template v-else>
              <p class="vibe-examples-label">질문 예시</p>
              <div class="vibe-suggest">
                <button type="button" class="vibe-sug vibe-sug-q" @click="submitRequest(QUESTION_EXAMPLES[0])">
                  <strong>Seedance 2.5로 10초 만들면 크레딧 얼마예요?</strong><span>답변만 하고 생성은 시작하지 않아요</span>
                </button>
                <button type="button" class="vibe-sug vibe-sug-q" @click="submitRequest(QUESTION_EXAMPLES[1])">
                  <strong>실패하면 크레딧은 어떻게 돼요?</strong><span>환불 정책을 알려드려요</span>
                </button>
              </div>
              </template>
            </div>

            <!-- 에이전트 작업 로그: 도구 호출 단위 카드 -->
            <section v-if="tools.length" class="vibe-tools" aria-label="생각 과정">
              <button type="button" class="vibe-thinking-head" :aria-expanded="thinkingOpen" @click="thinkingOpen = !thinkingOpen">
                <Sparkles :size="14" class="vibe-thinking-icon" />
                <span class="vibe-thinking-title">생각 과정</span>
                <span class="vibe-thinking-meta"><span>{{ toolsDoneCount }}</span><span>/</span><span>{{ tools.length }}</span><span>단계</span><span>·</span><span>{{ elapsedLabel }}</span></span>
                <span v-if="charged" class="vibe-charged">✦ {{ charged.toLocaleString() }} 차감됨</span>
                <ChevronDown :size="14" class="vibe-tool-chevron" :class="{ open: thinkingOpen }" />
              </button>
              <div v-if="thinkingOpen" class="vibe-tool-chips" aria-label="도구 호출">
                <span v-for="t in tools" :key="'chip-' + t.id" class="vibe-tool-chip" :class="t.status">
                  <Check v-if="t.status === 'done'" :size="11" />
                  <LoaderCircle v-else-if="t.status === 'running'" :size="11" class="vibe-spin" />
                  <TriangleAlert v-else-if="t.status === 'failed'" :size="11" />
                  <Circle v-else :size="11" />
                  <span>{{ t.title }}</span>
                </span>
              </div>
              <template v-if="thinkingOpen">
              <div v-for="t in tools" :key="t.id" class="vibe-tool" :class="t.status">
                <button
                  type="button"
                  class="vibe-tool-head"
                  :aria-expanded="t.expanded"
                  @click="t.expanded = !t.expanded"
                >
                  <span class="vibe-tool-icon">
                    <Check v-if="t.status === 'done'" :size="13" />
                    <LoaderCircle v-else-if="t.status === 'running'" :size="13" class="vibe-spin" />
                    <TriangleAlert v-else-if="t.status === 'failed'" :size="13" />
                    <Circle v-else :size="13" />
                  </span>
                  <span class="vibe-tool-title">{{ t.title }}</span>
                  <span v-if="t.credit" class="vibe-tool-credit">✦ {{ t.credit.toLocaleString() }}</span>
                  <span class="vibe-tool-status">{{ toolStatusLabel(t.status) }}</span>
                  <ChevronDown :size="14" class="vibe-tool-chevron" :class="{ open: t.expanded }" />
                </button>
                <div v-if="t.expanded" class="vibe-tool-detail">
                  <p>{{ t.detail }}</p>
                  <div v-if="t.id === 'generate' && stage === 'running'" class="vibe-progress" role="progressbar" :aria-valuenow="genProgress" aria-valuemin="0" aria-valuemax="100" aria-label="생성 진행률">
                    <div class="vibe-bar" :style="{ width: genProgress + '%' }" />
                  </div>
                  <p v-if="t.id === 'generate' && stage === 'running'" class="vibe-progress-label"><span>{{ genProgress }}%</span><span>·</span><span>{{ genStep }}</span></p>
                </div>
              </div>
              </template>
            </section>

            <!-- 견적 카드 (Approval Card 패턴) -->
            <section v-if="stage === 'quote'" class="vibe-card vibe-quote" aria-label="견적 확인">
              <div class="vibe-card-head">
                <p class="vibe-card-title">견적 확인</p>
                <span class="vibe-approval-badge">승인 대기</span>
                <span class="vibe-countdown" :class="{ urgent: quoteLeft <= 60 }">
                  <Timer :size="13" /><span>견적 유효 시간</span><strong>{{ quoteClock }}</strong>
                </span>
              </div>
              <div class="vibe-chips vibe-approval-chips"><span>{{ selectedModel }}</span><span>8초</span><span>16:9 · 720p</span><span v-if="attachedRefs.length"><span>레퍼런스</span> <span>{{ attachedRefs.length }}</span><span>개</span></span><span v-else>레퍼런스 없음</span></div>
              <div class="vibe-expiry" role="progressbar" aria-label="견적 만료까지" :aria-valuenow="quoteLeft" aria-valuemin="0" :aria-valuemax="QUOTE_TTL">
                <span class="vibe-expiry-label">만료까지</span>
                <span class="vibe-expiry-track"><span class="vibe-expiry-bar" :class="{ urgent: quoteLeft <= 60 }" :style="{ width: (quoteLeft / QUOTE_TTL * 100) + '%' }" /></span>
                <strong>{{ quoteClock }}</strong>
              </div>
              <dl class="vibe-rows">
                <div><dt>요청</dt><dd>{{ requestText }}</dd></div>
                <div><dt>모델</dt><dd>{{ selectedModel }}</dd></div>
                <div><dt>길이 · 비율 · 해상도</dt><dd>8초 · 16:9 · 720p</dd></div>
                <div class="vibe-quote-refs"><dt>레퍼런스</dt><dd>
                  <template v-if="attachedRefs.length">
                    <span class="vibe-quote-ref-list">
                      <span v-for="(r, i) in attachedRefs" :key="r.id" class="vibe-quote-ref">
                        <img v-if="r.thumb" :src="r.thumb" :alt="r.name" />
                        <span v-else class="vibe-quote-ref-noimg"><Play :size="12" /></span>
                        <span class="vibe-quote-ref-tag">{{ refTag(r, i) }}</span>
                        <span class="vibe-quote-ref-name">{{ r.name }}</span>
                      </span>
                    </span>
                    <span class="vibe-quote-ref-count"><span>{{ attachedRefs.length }}</span><span>개 첨부 · 견적 조건에 반영됨</span></span>
                  </template>
                  <span v-else class="vibe-quote-ref-none">레퍼런스 없음</span>
                </dd></div>
                <div><dt>단가</dt><dd>초당 ✦ 92</dd></div>
                <div class="vibe-rows-total"><dt>예상 크레딧</dt><dd>✦ {{ QUOTE_CREDIT.toLocaleString() }}</dd></div>
              </dl>
              <p class="vibe-note">승인하는 순간에만 차감돼요. 생성에 실패하면 전액 환불됩니다.</p>
              <div class="vibe-actions">
                <button type="button" class="vibe-btn ghost" @click="cancelQuote">취소</button>
                <button type="button" class="vibe-btn ghost" @click="requestRevision">수정 요청</button>
                <button type="button" class="vibe-btn primary" @click="approveQuote">승인하고 생성</button>
              </div>
            </section>

            <!-- 견적 만료 -->
            <section v-if="stage === 'expired'" class="vibe-card" aria-label="견적 만료">
              <p class="vibe-card-title">견적이 만료됐어요</p>
              <p class="vibe-card-desc">유효 시간 10분이 지나 견적이 닫혔어요. 크레딧은 차감되지 않았습니다. 같은 조건으로 다시 견적을 받을 수 있어요.</p>
              <div class="vibe-actions">
                <button type="button" class="vibe-btn ghost" @click="resetPanel">새 작업</button>
                <button type="button" class="vibe-btn primary" @click="requote">다시 견적 받기</button>
              </div>
            </section>

            <!-- 생성 중 개입 -->
            <section v-if="stage === 'running'" class="vibe-card" aria-label="생성 중">
              <p class="vibe-card-title vibe-running-title"><XcondaLogoLoader :size="22" label="생성 중" />생성 중이에요</p>
              <p class="vibe-card-desc">패널을 닫아도 작업은 계속돼요. 방향을 바꾸고 싶으면 아래에 적어주세요. 다음 단계부터 반영해요. 중지하면 남은 작업은 취소돼요.</p>
              <div class="vibe-actions">
                <button type="button" class="vibe-btn ghost" @click="takeOver">직접 이어받기</button>
                <button type="button" class="vibe-btn danger" @click="stopGeneration">중지하기</button>
              </div>
              <p class="vibe-card-desc">직접 이어받으면 AI가 멈추고 입력창으로 넘어가요.</p>
              <button type="button" class="vibe-sim-link" @click="failGeneration">프로토타입: 실패 상황 미리보기</button>
            </section>

            <!-- 실패: 환불 + 재시도 / 중지: 남은 작업 취소만 (결정 68) -->
            <section v-if="stage === 'failed' || stage === 'stopped'" class="vibe-card vibe-failed" aria-label="작업 중단">
              <p class="vibe-card-title">{{ stage === 'failed' ? '생성에 실패했어요' : '작업을 중지했어요' }}</p>
              <p class="vibe-card-desc">
                {{ stage === 'failed' ? '생성 중 문제가 생겨 작업을 마치지 못했어요.' : '요청하신 대로 생성을 멈췄고, 남은 작업은 취소됐어요.' }}
              </p>
              <p v-if="stage === 'failed'" class="vibe-refund"><RotateCcw :size="14" /><span>✦ {{ QUOTE_CREDIT.toLocaleString() }} 전액 환불됐어요</span></p>
              <div class="vibe-actions">
                <button type="button" class="vibe-btn ghost" @click="resetPanel">새 작업</button>
                <button type="button" class="vibe-btn primary" @click="retryGeneration">같은 조건으로 다시 시도</button>
              </div>
            </section>

            <!-- 완료: 결과 + 라이브러리 연결 -->
            <section v-if="stage === 'done'" class="vibe-card vibe-result" aria-label="생성 완료">
              <p class="vibe-card-title">완성했어요</p>
              <ResultVideoPlayer />
              <div class="vibe-chips vibe-result-chips"><span>8초</span><span>16:9 · 720p</span><span>{{ selectedModel }}</span><span v-if="attachedRefs.length"><span>레퍼런스</span> <span>{{ attachedRefs.length }}</span><span>개</span></span><span v-else>레퍼런스 없음</span></div>
              <p class="vibe-saved"><FolderCheck :size="14" /><span>라이브러리에 저장됐어요</span><span class="vibe-saved-sub">프롬프트와 설정도 함께 보관돼요</span></p>
              <div class="vibe-result-actions">
                <button type="button" class="vibe-btn primary" @click="goResult('library')">라이브러리에서 보기</button>
                <button type="button" class="vibe-btn ghost" @click="goResult('edit')">편집으로 보내기</button>
                <button type="button" class="vibe-btn ghost" @click="goResult('reference')">레퍼런스로 쓰기</button>
                <button type="button" class="vibe-btn ghost" @click="anotherVersion">다른 버전 만들기</button>
              </div>
            </section>

          </div>

          <div class="vibe-composer">
            <!-- 레퍼런스 첨부: 라이브러리 / 파일 올리기 두 경로를 버튼으로 명시 -->
            <div class="vibe-attach-row">
              <span class="vibe-attach-label">레퍼런스 첨부</span>
              <button type="button" class="vibe-attach-btn" @click="openLibrarySheet"><FolderOpen :size="15" /><span>라이브러리에서 가져오기</span></button>
              <button type="button" class="vibe-attach-btn" @click="fileInputRef?.click()"><Upload :size="15" /><span>파일 올리기</span></button>
              <input ref="fileInputRef" type="file" accept="image/*,video/*" multiple class="vibe-file-input" aria-label="파일 올리기" @change="onFilesPicked" />
            </div>
            <!-- 첨부된 레퍼런스 칩: 순번(@Image1)·이름·순서 이동·삭제 -->
            <div v-if="attachedRefs.length" class="vibe-ref-chips" aria-label="첨부한 레퍼런스">
              <div v-for="(r, i) in attachedRefs" :key="r.id" class="vibe-ref-chip">
                <img v-if="r.thumb" :src="r.thumb" :alt="r.name" class="vibe-ref-thumb" />
                <span v-else class="vibe-ref-thumb vibe-ref-noimg"><Play :size="14" /></span>
                <span class="vibe-ref-meta">
                  <span class="vibe-ref-tag">{{ refTag(r, i) }}</span>
                  <span class="vibe-ref-name" :title="r.name">{{ r.name }}</span>
                </span>
                <span class="vibe-ref-btns">
                  <button type="button" class="vibe-ref-btn" :disabled="i === 0" :aria-label="`${r.name} 앞으로 이동`" @click="moveRef(i, -1)"><ChevronLeft :size="13" /></button>
                  <button type="button" class="vibe-ref-btn" :disabled="i === attachedRefs.length - 1" :aria-label="`${r.name} 뒤로 이동`" @click="moveRef(i, 1)"><ChevronRight :size="13" /></button>
                  <button type="button" class="vibe-ref-btn vibe-ref-del" :aria-label="`${r.name} 삭제`" @click="removeRef(i)"><X :size="13" /></button>
                </span>
              </div>
            </div>
            <p v-else class="vibe-ref-empty">아직 첨부한 레퍼런스가 없어요. 인물·배경 이미지를 넣으면 그 분위기를 유지해서 만들어요.</p>
            <div class="vibe-promptbar">
              <button type="button" class="vibe-prompt-btn" aria-label="라이브러리 소스 첨부" @click="openLibrarySheet"><AtSign :size="15" /><span>소스</span></button>
              <button type="button" class="vibe-prompt-btn" aria-label="명령 열기" :aria-expanded="commandOpen" @click="commandOpen = !commandOpen"><Slash :size="15" /><span>명령</span></button>
              <label class="vibe-model-picker">
                <span>모델</span>
                <select v-model="selectedModel" aria-label="모델">
                  <option v-for="m in MODEL_OPTIONS" :key="m" :value="m">{{ m }}</option>
                </select>
              </label>
            </div>
            <div v-if="commandOpen" class="vibe-command-menu" role="menu" aria-label="명령">
              <button v-for="c in COMMANDS" :key="c.id" type="button" role="menuitem" class="vibe-command-item" @click="runCommand(c.id)">
                <strong>{{ c.label }}</strong><span>{{ c.desc }}</span>
              </button>
            </div>
            <div class="vibe-input-row">
              <input
                ref="inputRef"
                v-model="panelInput"
                class="vibe-input"
                :placeholder="inputPlaceholder"
                @keyup.enter="sendPanelMessage"
                @input="commandOpen = panelInput.startsWith('/')"
              />
              <MicButton @transcript="appendVoiceText" />
              <button type="button" class="vibe-send" :disabled="!panelInput.trim()" aria-label="보내기" @click="sendPanelMessage"><ArrowUp :size="16" /></button>
            </div>
            <p class="vibe-hint">{{ composerHint }}</p>
          </div>

          <!-- 라이브러리 시트: 패널 안에서 열림(기존 카탈로그 재사용).
               LibraryReferencePanel 피커는 z-90이라 패널(z-100) 뒤에 가려져 패널 내부 시트로 둔다. -->
          <div v-if="librarySheetOpen" class="vibe-lib-sheet" role="dialog" aria-modal="true" aria-label="라이브러리에서 가져오기" @keydown.esc.stop="librarySheetOpen = false">
            <div class="vibe-lib-head">
              <div>
                <p class="vibe-lib-title">라이브러리에서 가져오기</p>
                <p class="vibe-lib-sub">쓸 에셋을 골라주세요</p>
              </div>
              <button type="button" class="vibe-mini vibe-mini-icon" aria-label="닫기" @click="librarySheetOpen = false"><X :size="15" /></button>
            </div>
            <label class="vibe-lib-search">
              <Search :size="15" />
              <input v-model="libraryQuery" type="search" placeholder="이름·프로젝트로 찾기" aria-label="이름·프로젝트로 찾기" />
            </label>
            <div class="vibe-lib-kinds" role="group" aria-label="종류 필터">
              <button v-for="k in libraryKinds" :key="k.id" type="button" :aria-pressed="libraryKind === k.id" :class="{ active: libraryKind === k.id }" @click="libraryKind = k.id">{{ k.label }}</button>
            </div>
            <div class="vibe-lib-grid">
              <button
                v-for="item in libraryItems" :key="item.id" type="button"
                class="vibe-lib-item" :class="{ picked: libraryPicked.has(item.id) }"
                :aria-pressed="libraryPicked.has(item.id)"
                @click="toggleLibraryPick(item.id)"
              >
                <span class="vibe-lib-thumb">
                  <img :src="item.thumb" :alt="item.name" loading="lazy" />
                  <span v-if="libraryPicked.has(item.id)" class="vibe-lib-check"><Check :size="14" /></span>
                  <span class="vibe-lib-type">{{ item.type }}</span>
                </span>
                <span class="vibe-lib-name">{{ item.name }}</span>
                <span class="vibe-lib-proj">{{ item.project }}</span>
              </button>
              <p v-if="!libraryItems.length" class="vibe-lib-none">검색 결과가 없어요</p>
            </div>
            <div class="vibe-lib-foot">
              <span class="vibe-lib-count"><span>{{ libraryPicked.size }}</span><span>개 선택됨</span></span>
              <button type="button" class="vibe-btn ghost" @click="librarySheetOpen = false">취소</button>
              <button type="button" class="vibe-btn primary" :disabled="!libraryPicked.size" @click="confirmLibraryPick"><span>{{ libraryPicked.size }}</span><span>개 가져오기</span></button>
            </div>
          </div>
        </motion.div>
      </DrawerContent>
    </DrawerPortal>
  </DrawerRoot>
</template>

<script setup lang="ts">
import { DrawerContent, DrawerHandle, DrawerOverlay, DrawerPortal, DrawerRoot } from 'reka-ui'
import { motion } from 'motion-v'
import { useMediaQuery } from '@vueuse/core'
import {
  ArrowUp, Check, ChevronDown, ChevronLeft, ChevronRight, Circle, FolderCheck,
  AtSign, FolderOpen, LoaderCircle, Play, RotateCcw, Search, Slash, Sparkles, Timer,
  MousePointer2, TriangleAlert, Upload, X,
} from '@lucide/vue'
import { createLibraryCatalog, type LibraryAsset } from '~/data/library-assets'
import ResultVideoPlayer from '~/components/ResultVideoPlayer.vue'
import { parseVoiceCommand, VOICE_COMMAND_HELP } from '~/composables/useVoiceCommands'
import { toast } from 'vue-sonner'

const props = defineProps<{ open: boolean; context: string; initialMode?: 'question' | 'create'; openNonce?: number }>()
const emit = defineEmits<{ close: []; navigate: [screen: number] }>()

const isMobile = useMediaQuery('(max-width: 480px)')
const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

const portalHost = ref<HTMLElement | null>(null)
const portalReady = ref(false)
onMounted(() => { portalReady.value = true })

function onOpenChange(next: boolean) {
  if (!next) emit('close')
}

// ---- 에이전트 상태 ----
type Stage = 'idle' | 'planning' | 'quote' | 'expired' | 'running' | 'done' | 'failed' | 'stopped'
type ToolStatus = 'wait' | 'running' | 'done' | 'failed'
interface ToolEntry { id: string; title: string; detail: string; status: ToolStatus; credit?: number; expanded: boolean }
interface Message { role: 'user' | 'agent'; text: string; streaming?: boolean }

const QUOTE_CREDIT = 736 // Seedance 2.5 720p 초당 92cr × 8초 (정책 단가)
const QUOTE_TTL = 600 // 견적 유효 10분 (결정 68)

const stage = ref<Stage>('idle')
// 하나의 입구에서 질문(챗봇)/제작(에이전트) 모드를 오간다. 전환해도 대화는 유지된다.
const mode = ref<'question' | 'create'>(props.initialMode ?? 'create')
function setMode(next: 'question' | 'create') { mode.value = next }
const messages = ref<Message[]>([])
const tools = ref<ToolEntry[]>([])
const panelInput = ref('')
const requestText = ref('')
const charged = ref(0)
const quoteLeft = ref(QUOTE_TTL)
const genProgress = ref(0)
const genStep = ref('')
const stepTimes = ref<Record<string, string>>({})
const thinkingOpen = ref(true)
const followUps = ref<string[]>([])
const streamingAnswer = ref(false)
const selectedModel = ref('Seedance 2.5')
const MODEL_OPTIONS = ['Seedance 2.5', 'Kling 4.0', 'Veo 3.1']
const commandOpen = ref(false)
const COMMANDS = [
  { id: 'video', label: '영상 만들기', desc: '8초 영상 계획과 견적을 받아요' },
  { id: 'storyboard', label: '스토리보드 만들기', desc: '컷 3개로 나눠 구도를 잡아요' },
  { id: 'question', label: '질문하기', desc: '크레딧 차감 없이 답해요' },
  { id: 'reference', label: '레퍼런스 첨부', desc: '라이브러리에서 에셋을 가져와요' },
]
const elapsedMs = ref(0)
let elapsedTimer: ReturnType<typeof setInterval> | null = null
let elapsedStart = 0
const elapsedLabel = computed(() => `${(elapsedMs.value / 1000).toFixed(1)}s`)
const toolsDoneCount = computed(() => tools.value.filter(t => t.status === 'done').length)
function startElapsed() {
  elapsedStart = Date.now() - elapsedMs.value
  if (elapsedTimer) clearInterval(elapsedTimer)
  elapsedTimer = setInterval(() => { elapsedMs.value = Date.now() - elapsedStart }, 100)
}
function stopElapsed() {
  if (elapsedTimer) { clearInterval(elapsedTimer); elapsedTimer = null }
}
function runCommand(id: string) {
  commandOpen.value = false
  if (id === 'video') submitRequest(CREATE_EXAMPLES[0])
  else if (id === 'storyboard') submitRequest(CREATE_EXAMPLES[1])
  else if (id === 'question') { setMode('question'); inputRef.value?.focus() }
  else if (id === 'reference') openLibrarySheet()
}
// 답변 스트리밍: 글자를 조금씩 채우고 끝나면 후속 제안 칩을 띄운다.
function streamAgentMessage(text: string, nextFollowUps: string[] = []) {
  const msg: Message = { role: 'agent', text: '', streaming: true }
  messages.value.push(msg)
  streamingAnswer.value = true
  startElapsed()
  let i = 0
  const step = reduceMotion.value ? text.length : 3
  const iv = setInterval(() => {
    i = Math.min(text.length, i + step)
    msg.text = text.slice(0, i)
    scrollToBottom()
    if (i >= text.length) {
      clearInterval(iv)
      msg.streaming = false
      streamingAnswer.value = false
      if (stage.value !== 'planning' && stage.value !== 'running') stopElapsed()
      followUps.value = nextFollowUps
      scrollToBottom()
    }
  }, 30)
  timers.push(iv as unknown as ReturnType<typeof setTimeout>)
}
const bodyRef = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)

const stepDefs = [
  { key: 'plan', label: '계획' },
  { key: 'quote', label: '견적' },
  { key: 'approve', label: '승인' },
  { key: 'generate', label: '생성 중' },
  { key: 'done', label: '완료' },
]
const stepIndex = computed(() => {
  switch (stage.value) {
    case 'planning': return 0
    case 'quote': case 'expired': return 1
    case 'running': case 'failed': case 'stopped': return 3
    case 'done': return 4
    default: return -1
  }
})

const quoteClock = computed(() => {
  const m = Math.floor(quoteLeft.value / 60)
  const s = quoteLeft.value % 60
  return `${m}:${String(s).padStart(2, '0')}`
})

const inputPlaceholder = computed(() => {
  if (stage.value === 'running') return '방향 수정 내용을 적어주세요'
  if (stage.value === 'quote') return '수정할 내용을 적어주세요'
  return mode.value === 'question' ? '궁금한 점을 물어보세요' : '무엇을 만들지 적어주세요'
})

const composerHint = computed(() => {
  if (stage.value === 'quote') return '첨부를 바꾸면 견적 카드의 레퍼런스 조건도 함께 바뀌어요. 수정 내용은 아래에 적어주세요.'
  if (mode.value === 'question') return '질문은 바로 답해요. 크레딧은 차감되지 않아요. Enter 전송'
  return '프롬프트를 적어주세요. 위 예시를 눌러 시작해도 돼요. 레퍼런스는 @Image1 순서로 참조돼요. Enter 전송 · ' + VOICE_COMMAND_HELP
})

const CREATE_EXAMPLES = ['이 장면으로 8초 영상 만들어줘', '컷 3개로 나눠 스토리보드 만들어줘']
const QUESTION_EXAMPLES = ['Seedance 2.5로 10초 만들면 크레딧 얼마예요?', '실패하면 크레딧은 어떻게 돼요?']

function toolStatusLabel(s: ToolStatus): string {
  return { wait: '대기', running: '진행 중', done: '완료', failed: '실패' }[s]
}

function scrollToBottom() {
  nextTick(() => {
    const el = bodyRef.value
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduceMotion.value ? 'auto' : 'smooth' })
  })
}

function stamp(key: string) {
  const d = new Date()
  stepTimes.value = { ...stepTimes.value, [key]: `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` }
}

// ---- 타이머 ----
const timers: ReturnType<typeof setTimeout>[] = []
let quoteTimer: ReturnType<typeof setInterval> | null = null
let genTimer: ReturnType<typeof setInterval> | null = null
function later(fn: () => void, ms: number) {
  timers.push(setTimeout(fn, reduceMotion.value ? Math.min(ms, 120) : ms))
}
function clearTimers() {
  stopElapsed()
  timers.forEach(clearTimeout)
  timers.length = 0
  if (quoteTimer) { clearInterval(quoteTimer); quoteTimer = null }
  if (genTimer) { clearInterval(genTimer); genTimer = null }
}
onUnmounted(clearTimers)

function resetPanel() {
  clearTimers()
  stage.value = 'idle'
  messages.value = []
  tools.value = []
  panelInput.value = ''
  attachedRefs.value.forEach(r => { if (r.source === 'upload' && r.thumb.startsWith('blob:')) URL.revokeObjectURL(r.thumb) })
  attachedRefs.value = []
  librarySheetOpen.value = false
  requestText.value = ''
  charged.value = 0
  quoteLeft.value = QUOTE_TTL
  genProgress.value = 0
  stepTimes.value = {}
  followUps.value = []
  streamingAnswer.value = false
  commandOpen.value = false
  thinkingOpen.value = true
  elapsedMs.value = 0
}

// 열릴 때: 맥락 버튼이 지정한 모드로 열고, 대화 맥락은 닫았다 열어도 유지한다.
// 초기화는 '새 작업' 버튼으로만 한다. 단, 진행 중·완료 작업이 있으면
// 모드를 제작으로 고정해 작업 흐름이 끊기지 않게 한다.
watch([() => props.open, () => props.openNonce], ([next]) => {
  if (!next) return
  if (stage.value === 'running' || stage.value === 'done' || stage.value === 'quote') mode.value = 'create'
  else if (props.initialMode) mode.value = props.initialMode
  scrollToBottom()
})

// ---- 질문 / 제작 분기 ----
function isQuestion(text: string): boolean {
  if (QUESTION_EXAMPLES.includes(text)) return true
  if (CREATE_EXAMPLES.includes(text)) return false
  return /[?？]|얼마|어떻게|뭐예요|뭔가요|차이|가능해|되나요|돼요|알려/.test(text)
    && !/만들어|생성해|제작해|편집해|늘려/.test(text)
}

function answerQuestion(text: string): string {
  if (/실패|환불/.test(text)) {
    return '생성에 실패하면 승인 때 차감된 크레딧이 전액 환불돼요. 생성 중에 중지하면 남은 작업은 취소돼요. 승인 전에는 차감이 없어요.'
  }
  if (/크레딧|얼마|단가|비용/.test(text)) {
    return 'Seedance 2.5는 480p 초당 41크레딧, 720p 초당 92크레딧, 1080p 초당 226크레딧이에요. 720p로 10초면 920크레딧입니다. 레퍼런스 영상을 넣으면 더 저렴해져요.'
  }
  return '네, 도와드릴게요. 제작을 맡기시면 계획과 견적을 먼저 보여드리고, 승인하신 뒤에만 크레딧이 차감돼요. 만들고 싶은 장면을 적어보세요.'
}

function submitRequest(text: string) {
  const trimmed = text.trim()
  if (!trimmed || stage.value === 'planning' || stage.value === 'running') return
  messages.value.push({ role: 'user', text: trimmed })
  panelInput.value = ''
  followUps.value = []
  commandOpen.value = false

  if (stage.value === 'quote') {
    // 견적 단계 수정 요청: 계획에 반영하고 견적을 다시 낸다.
    messages.value.push({ role: 'agent', text: '수정 내용을 반영해 견적을 다시 계산할게요.' })
    requestText.value = `${requestText.value} · ${trimmed}`
    restartQuote()
    scrollToBottom()
    return
  }

  if (isQuestion(trimmed)) {
    mode.value = 'question'
    later(() => {
      streamAgentMessage(answerQuestion(trimmed), [CREATE_EXAMPLES[0], QUESTION_EXAMPLES[1]])
    }, 450)
    scrollToBottom()
    return
  }

  mode.value = 'create'
  requestText.value = trimmed
  startPlanning()
  scrollToBottom()
}

// 음성 입력·편집 명령: 명령이면 실행하고, 아니면 입력창 뒤에 이어 붙인다.
// 말로 편집할 수 있게 승인·중지·취소·모드 전환·지우기까지 음성으로 처리한다.
function appendVoiceText(text: string) {
  const cmd = parseVoiceCommand(text)
  if (cmd) {
    switch (cmd.type) {
      case 'submit': sendPanelMessage(); return
      case 'approve':
        if (stage.value === 'quote') approveQuote()
        else toast('승인할 견적이 없어요. 먼저 제작 요청을 보내 주세요.')
        return
      case 'stop':
        if (stage.value === 'running') stopGeneration()
        else toast('진행 중인 생성이 없어요.')
        return
      case 'cancel':
        if (stage.value === 'quote' || stage.value === 'expired') cancelQuote()
        else toast('취소할 견적이 없어요.')
        return
      case 'reset': resetPanel(); return
      case 'clear': panelInput.value = ''; inputRef.value?.focus(); return
      case 'mode': setMode(cmd.mode); toast(cmd.mode === 'question' ? '질문 모드로 바꿨어요.' : '제작 모드로 바꿨어요.'); return
      default: break
    }
  }
  panelInput.value = panelInput.value.trim() ? `${panelInput.value.trim()} ${text}` : text
  inputRef.value?.focus()
}
function sendPanelMessage() {
  const text = panelInput.value.trim()
  if (!text) return
  if (stage.value === 'running') {
    // 생성 중 방향 수정: 중단 없이 다음 단계부터 반영.
    messages.value.push({ role: 'user', text })
    panelInput.value = ''
    later(() => {
      streamAgentMessage('방향 수정을 받았어요. 남은 생성 단계부터 반영할게요. 추가 차감은 없어요.')
    }, 450)
    scrollToBottom()
    return
  }
  submitRequest(text)
}

// ---- 레퍼런스 첨부 (라이브러리 / 파일 올리기) ----
interface AttachedRef { id: string; name: string; thumb: string; kind: string; source: 'library' | 'upload' }
const attachedRefs = ref<AttachedRef[]>([])
const fileInputRef = ref<HTMLInputElement | null>(null)

function refTag(r: AttachedRef, i: number): string {
  const prefix = r.kind === 'video' ? '@Video' : r.kind === 'audio' ? '@Audio' : '@Image'
  return `${prefix}${i + 1}`
}

function attachRefs(list: AttachedRef[]) {
  const seen = new Set(attachedRefs.value.map(r => r.id))
  attachedRefs.value = [...attachedRefs.value, ...list.filter(r => !seen.has(r.id))]
}

function removeRef(i: number) {
  const [gone] = attachedRefs.value.splice(i, 1)
  if (gone?.source === 'upload' && gone.thumb.startsWith('blob:')) URL.revokeObjectURL(gone.thumb)
}

function moveRef(i: number, dir: -1 | 1) {
  const j = i + dir
  if (j < 0 || j >= attachedRefs.value.length) return
  const next = [...attachedRefs.value]
  ;[next[i], next[j]] = [next[j], next[i]]
  attachedRefs.value = next
}

function onFilesPicked(e: Event) {
  const input = e.target as HTMLInputElement
  const files = Array.from(input.files ?? [])
  attachRefs(files.map((f, i) => ({
    id: `upload-${Date.now()}-${i}-${f.name}`,
    name: f.name,
    // 영상 파일은 썸네일 대신 아이콘으로 표시한다(브라우저 디코딩 의존 회피).
    thumb: f.type.startsWith('image/') ? URL.createObjectURL(f) : '',
    kind: f.type.startsWith('video/') ? 'video' : 'image',
    source: 'upload' as const,
  })))
  input.value = ''
}

// 라이브러리 시트: 기존 카탈로그(createLibraryCatalog)를 그대로 쓴다.
const librarySheetOpen = ref(false)
const libraryQuery = ref('')
const libraryKind = ref('all')
const libraryPicked = ref(new Set<number>())
const libraryCatalog: LibraryAsset[] = createLibraryCatalog().assets
const libraryKinds = [
  { id: 'all', label: '전체' },
  { id: 'image', label: '이미지' },
  { id: 'character', label: '캐릭터' },
  { id: 'background', label: '배경' },
  { id: 'video', label: '영상' },
  { id: 'audio', label: '오디오' },
]
const libraryItems = computed(() => {
  const q = libraryQuery.value.trim().toLowerCase()
  return libraryCatalog.filter(a =>
    (libraryKind.value === 'all' || a.kind === libraryKind.value)
    && (!q || `${a.name} ${a.project} ${a.type} ${a.origin}`.toLowerCase().includes(q)))
})

function openLibrarySheet() {
  libraryPicked.value = new Set()
  libraryQuery.value = ''
  libraryKind.value = 'all'
  librarySheetOpen.value = true
}

function toggleLibraryPick(id: number) {
  const next = new Set(libraryPicked.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  libraryPicked.value = next
}

function confirmLibraryPick() {
  attachRefs(libraryCatalog
    .filter(a => libraryPicked.value.has(a.id))
    .map(a => ({ id: `library-${a.id}`, name: a.name, thumb: a.thumb, kind: a.kind, source: 'library' as const })))
  librarySheetOpen.value = false
}

// ---- 계획 → 견적 ----
function planTools(): ToolEntry[] {
  return [
    { id: 'context', title: '화면 맥락 확인', detail: attachedRefs.value.length ? `현재 화면의 선택 컷 1개와 첨부한 레퍼런스 ${attachedRefs.value.length}개를 읽었어요.` : '현재 화면의 선택 컷 1개를 읽었어요. 첨부한 레퍼런스는 없어요.', status: 'wait', expanded: false },
    { id: 'model', title: '모델 선택 · Seedance 2.5', detail: '8초 · 16:9 · 720p 조건에 맞는 모델을 골랐어요. 레퍼런스 유지가 가능해요.', status: 'wait', expanded: false },
    { id: 'reference', title: '레퍼런스 연결', detail: attachedRefs.value.length ? attachedRefs.value.map((r, i) => `${refTag(r, i)} ${r.name}`).join(' · ') + ' 순서로 작업에 연결했어요.' : '첨부된 레퍼런스가 없어 프롬프트만으로 생성해요. 아래 첨부 버튼으로 넣을 수 있어요.', status: 'wait', expanded: false },
    { id: 'prompt', title: '프롬프트 작성', detail: '장면 설명과 카메라 움직임(천천히 줌인)을 생성 프롬프트로 정리했어요.', status: 'wait', expanded: false },
    { id: 'estimate', title: '견적 계산', detail: '초당 92크레딧 × 8초로 계산했어요. 승인 전에는 차감되지 않아요.', status: 'wait', expanded: true },
  ]
}

function startPlanning() {
  elapsedMs.value = 0
  startElapsed()
  thinkingOpen.value = true
  stage.value = 'planning'
  charged.value = 0
  stepTimes.value = {}
  stamp('plan')
  tools.value = planTools()
  messages.value.push({ role: 'agent', text: '계획을 세우고 견적을 계산할게요. 승인하기 전에는 크레딧이 차감되지 않아요.' })
  tools.value.forEach((t, i) => {
    later(() => { t.status = 'running'; scrollToBottom() }, 350 + i * 650)
    later(() => { t.status = 'done'; scrollToBottom() }, 350 + i * 650 + 550)
  })
  later(() => {
    stage.value = 'quote'
    stopElapsed()
    stamp('quote')
    startQuoteCountdown()
    scrollToBottom()
  }, 350 + tools.value.length * 650 + 200)
}

function startQuoteCountdown() {
  quoteLeft.value = QUOTE_TTL
  if (quoteTimer) clearInterval(quoteTimer)
  quoteTimer = setInterval(() => {
    quoteLeft.value -= 1
    if (quoteLeft.value <= 0) {
      if (quoteTimer) { clearInterval(quoteTimer); quoteTimer = null }
      if (stage.value === 'quote') {
        stage.value = 'expired'
        scrollToBottom()
      }
    }
  }, 1000)
}

function restartQuote() {
  const est = tools.value.find((t) => t.id === 'estimate')
  if (est) {
    est.status = 'running'
    later(() => {
      est.status = 'done'
      stage.value = 'quote'
      stamp('quote')
      startQuoteCountdown()
      scrollToBottom()
    }, 700)
  }
}

function requote() {
  messages.value.push({ role: 'agent', text: '같은 조건으로 견적을 다시 냈어요.' })
  stage.value = 'quote'
  stamp('quote')
  startQuoteCountdown()
  scrollToBottom()
}

function cancelQuote() {
  if (quoteTimer) { clearInterval(quoteTimer); quoteTimer = null }
  messages.value.push({ role: 'agent', text: '견적을 취소했어요. 차감된 크레딧은 없어요.' })
  stage.value = 'idle'
  tools.value = []
  stepTimes.value = {}
  scrollToBottom()
}

function requestRevision() {
  inputRef.value?.focus()
}

// ---- 승인 → 생성 ----
function approveQuote() {
  startElapsed()
  if (quoteTimer) { clearInterval(quoteTimer); quoteTimer = null }
  stage.value = 'running'
  charged.value = QUOTE_CREDIT
  stamp('approve')
  stamp('generate')
  genProgress.value = 0
  genStep.value = '작업 등록 완료'
  tools.value.push({
    id: 'generate',
    title: '영상 생성 실행 · Seedance 2.5',
    detail: '승인되어 크레딧이 차감됐고 생성 작업을 등록했어요. 실패하면 전액 환불됩니다.',
    status: 'running',
    credit: QUOTE_CREDIT,
    expanded: true,
  })
  messages.value.push({ role: 'agent', text: '승인 감사해요. 생성을 시작했어요.' })
  scrollToBottom()

  const steps = ['작업 등록 완료', '장면 생성 중', '움직임 다듬는 중', '결과 저장 중', '생성 완료']
  if (genTimer) clearInterval(genTimer)
  genTimer = setInterval(() => {
    genProgress.value = Math.min(100, genProgress.value + Math.floor(Math.random() * 7) + 5)
    genStep.value = steps[Math.min(steps.length - 1, Math.floor(genProgress.value / 22))]
    if (genProgress.value >= 100) finishGeneration()
  }, 550)
}

function finishGeneration() {
  if (genTimer) { clearInterval(genTimer); genTimer = null }
  genProgress.value = 100
  genStep.value = '생성 완료'
  const gen = tools.value.find((t) => t.id === 'generate')
  if (gen) gen.status = 'done'
  tools.value.push({
    id: 'save',
    title: '라이브러리에 저장',
    detail: '결과 영상과 프롬프트·설정을 현재 프로젝트 라이브러리에 보관했어요.',
    status: 'done',
    expanded: false,
  })
  stage.value = 'done'
  stopElapsed()
  stamp('done')
  streamAgentMessage('완성했어요. 라이브러리에서 바로 레퍼런스로 다시 쓸 수 있어요.', [CREATE_EXAMPLES[1], QUESTION_EXAMPLES[0]])
  scrollToBottom()
}

function stopGeneration() {
  stopElapsed()
  if (genTimer) { clearInterval(genTimer); genTimer = null }
  const gen = tools.value.find((t) => t.id === 'generate')
  if (gen) gen.status = 'failed'
  stage.value = 'stopped'
  scrollToBottom()
}

// 직접 이어받기 (VIBE-U07): 사용자가 개입하면 AI를 멈추고 입력창으로 넘긴다.
function takeOver() {
  stopGeneration()
  messages.value.push({ role: 'agent', text: '직접 이어받았어요. 원하는 내용을 입력해 주세요.' })
  inputRef.value?.focus()
  scrollToBottom()
}

function failGeneration() {
  stopElapsed()
  if (genTimer) { clearInterval(genTimer); genTimer = null }
  const gen = tools.value.find((t) => t.id === 'generate')
  if (gen) {
    gen.status = 'failed'
    gen.detail = '생성 서버 응답이 끊겨 작업을 마치지 못했어요. 차감된 크레딧은 전액 환불됐습니다.'
  }
  charged.value = 0
  stage.value = 'failed'
  scrollToBottom()
}

function retryGeneration() {
  // 재시도는 새 견적 없이 같은 조건으로 다시 승인 흐름을 탄다.
  tools.value = tools.value.filter((t) => t.id !== 'generate' && t.id !== 'save')
  messages.value.push({ role: 'agent', text: '같은 조건으로 다시 시도할게요. 견적을 확인해주세요.' })
  stage.value = 'quote'
  stamp('quote')
  startQuoteCountdown()
  scrollToBottom()
}

// ---- 결과 액션 ----
function goResult(kind: 'library' | 'edit' | 'reference') {
  // 화면 번호: 라이브러리 mo-11/pc-19, 영상 편집 mo-09/pc-16, 영상 생성 mo-06/pc-13
  const screen = kind === 'library'
    ? (isMobile.value ? 11 : 19)
    : kind === 'edit'
      ? (isMobile.value ? 9 : 16)
      : (isMobile.value ? 6 : 13)
  emit('navigate', screen)
  emit('close')
}

function anotherVersion() {
  tools.value = tools.value.filter((t) => t.id !== 'generate' && t.id !== 'save')
  charged.value = 0
  messages.value.push({ role: 'agent', text: '다른 버전을 만들게요. 견적을 확인해주세요.' })
  stage.value = 'quote'
  stamp('quote')
  startQuoteCountdown()
  scrollToBottom()
}
</script>

<style>
/* Vibe AI 에이전트 패널: Reka UI Drawer 기반 — 스와이프 이동량은
   --drawer-swipe-movement-* 변수로 받아 transform에 얹는다. */
.vibe-portal-host { display: contents; }
.vibe-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.68); -webkit-backdrop-filter: blur(3px) saturate(0.8); backdrop-filter: blur(3px) saturate(0.8); z-index: 90; cursor: pointer; }
.vibe-backdrop[data-state='open'] { animation: vibe-fade-in 0.25s ease; }
.vibe-backdrop[data-state='closed'] { animation: vibe-fade-out 0.2s ease forwards; }
@keyframes vibe-fade-in { from { opacity: 0; } }
@keyframes vibe-fade-out { to { opacity: 0; } }
.vibe-panel { position: fixed; top: 0; right: 0; bottom: 0; width: 391px; max-width: 100vw; background: var(--x-panel); color: var(--x-text); z-index: 100; display: flex; flex-direction: column; border-left: 1px solid var(--x-border-strong); box-shadow: -20px 0 56px rgba(0,0,0,0.68); outline: none; transform: translate(var(--drawer-swipe-movement-x, 0px), var(--drawer-swipe-movement-y, 0px)); transition: transform 0.45s cubic-bezier(0.32, 0.72, 0, 1); touch-action: pan-y; }
.vibe-panel[data-swiping] { transition: none; }
.vibe-panel[data-state='open'] { animation: vibe-slide-in-right 0.34s cubic-bezier(0.22, 1, 0.36, 1); }
.vibe-panel[data-state='closed'] { transform: translateX(100%); }
@keyframes vibe-slide-in-right { from { transform: translateX(100%); } }
.vibe-panel-sheet { top: auto; left: 0; right: 0; bottom: 0; width: 100vw; max-width: 100vw; max-height: 88dvh; border-left: 0; border-top: 1px solid var(--x-border-strong); border-radius: var(--x-radius-lg) 16px 0 0; background: var(--x-elevated); box-shadow: 0 -20px 56px rgba(0,0,0,0.68), inset 0 1px 0 rgba(255,255,255,0.07); touch-action: pan-x; }
.vibe-panel-sheet[data-state='open'] { animation: vibe-slide-in-up 0.34s cubic-bezier(0.22, 1, 0.36, 1); }
.vibe-panel-sheet[data-state='closed'] { transform: translateY(100%); }
@keyframes vibe-slide-in-up { from { transform: translateY(100%); } }
/* 핸들: 보이는 바는 다른 시트와 같은 44x5, 끌기 히트 영역은 패딩 포함 72x24 */
.vibe-handle { width: 72px; height: 24px; padding: 9.5px 14px; box-sizing: border-box; border: 0; border-radius: var(--x-radius-pill); background-color: var(--x-text-dim); background-clip: content-box; margin: 6px auto 0; flex-shrink: 0; cursor: grab; touch-action: none; }
.vibe-inner { display: flex; flex-direction: column; flex: 1; min-height: 0; position: relative; }
.vibe-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 12px 16px; border-bottom: 1px solid var(--x-border); }
.vibe-title { display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 14px; }
.vibe-title-icon { display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: var(--x-radius-md); background: var(--x-elevated); border: 1px solid var(--x-border); }
.vibe-conn { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 400; color: var(--x-text-3); }
.vibe-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--x-success); display: inline-block; }
.vibe-head-btns { display: flex; gap: 6px; flex-shrink: 0; }
.vibe-mini { min-height: 44px; background: var(--x-elevated); color: var(--x-text); border: 1px solid var(--x-border); border-radius: var(--x-radius-md); padding: 5px 12px; font-size: 12px; cursor: pointer; }
.vibe-mini-icon { display: inline-flex; align-items: center; justify-content: center; width: 44px; padding: 0; }
.vibe-modebar { display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-bottom: 1px solid var(--x-border); }
.vibe-mode { display: inline-flex; flex-shrink: 0; background: var(--x-elevated); border: 1px solid var(--x-border); border-radius: var(--x-radius-pill); padding: 3px; }
.vibe-mode button { min-height: 44px; min-width: 64px; border: 0; border-radius: var(--x-radius-pill); background: transparent; color: var(--x-text-3); font-size: 13px; font-weight: 600; cursor: pointer; padding: 0 16px; }
.vibe-mode button.active { background: var(--x-brand); color: var(--x-on-brand); }
.vibe-mode-note { margin: 0; font-size: 11px; color: var(--x-text-3); line-height: 1.45; }
.vibe-body { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 12px; }
.vibe-context { background: var(--x-elevated); border: 1px solid var(--x-border); border-radius: var(--x-radius-md); padding: 12px; }
.vibe-context-label { font-size: 11px; color: var(--x-text-3); margin: 0 0 4px; }
.vibe-context-title { font-size: 14px; font-weight: 600; margin: 0 0 6px; }
.vibe-context-note { font-size: 12px; color: var(--x-text-soft); margin: 0 0 8px; line-height: 1.55; }
.vibe-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.vibe-chips span { background: var(--x-panel); border: 1px solid var(--x-border); border-radius: var(--x-radius-pill); padding: 3px 8px; font-size: 11px; color: var(--x-text-soft); }

/* 스테퍼 */
.vibe-stepper { display: flex; list-style: none; margin: 0; padding: 4px 0 0; gap: 2px; }
.vibe-stepper li { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; position: relative; font-size: 11px; color: var(--x-text-dim); text-align: center; }
.vibe-stepper li::before { content: ''; position: absolute; top: 10px; left: -50%; width: 100%; height: 2px; background: var(--x-border); z-index: 0; }
.vibe-stepper li:first-child::before { display: none; }
.vibe-stepper li.done::before, .vibe-stepper li.current::before { background: var(--x-brand); }
.vibe-step-dot { position: relative; z-index: 1; width: 21px; height: 21px; border-radius: 50%; border: 2px solid var(--x-border); background: var(--x-panel); display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; }
.vibe-stepper li.done { color: var(--x-text); }
.vibe-stepper li.done .vibe-step-dot { border-color: var(--x-success); color: var(--x-success); }
.vibe-stepper li.current { color: var(--x-brand); font-weight: 700; }
.vibe-stepper li.current .vibe-step-dot { border-color: var(--x-brand); color: var(--x-brand); }
.vibe-stepper li.failed { color: var(--x-error); }
.vibe-stepper li.failed .vibe-step-dot { border-color: var(--x-error); color: var(--x-error); }
.vibe-step-time { font-size: 11px; color: var(--x-text-dim); font-weight: 400; }
.vibe-spin { animation: vibe-rotate 0.9s linear infinite; }
@keyframes vibe-rotate { to { transform: rotate(360deg); } }

/* 대화 */
.vibe-chat { display: flex; flex-direction: column; gap: 8px; }
.vibe-msg { display: flex; gap: 8px; align-items: flex-start; max-width: 92%; }
.vibe-msg p { margin: 0; font-size: 13px; line-height: 1.55; padding: 9px 12px; border-radius: var(--x-radius-md); }
.vibe-msg.user { align-self: flex-end; }
.vibe-msg.user p { background: var(--x-brand); color: var(--x-on-brand); border-bottom-right-radius: 4px; font-weight: 500; }
.vibe-msg.agent p { background: var(--x-elevated); border: 1px solid var(--x-border); border-bottom-left-radius: 4px; color: var(--x-text); }
.vibe-msg-avatar { flex-shrink: 0; width: 22px; height: 22px; border-radius: var(--x-radius-sm); background: var(--x-border); color: var(--x-brand); display: inline-flex; align-items: center; justify-content: center; margin-top: 2px; }

/* 예시 */
.vibe-examples { display: flex; flex-direction: column; gap: 8px; }
.vibe-examples-label { font-size: 11px; font-weight: 700; color: var(--x-text-3); margin: 4px 0 0; letter-spacing: 0.02em; }
.vibe-suggest { display: flex; flex-direction: column; gap: 8px; }
.vibe-sug { text-align: left; min-height: 44px; background: var(--x-elevated); border: 1px solid var(--x-border); border-radius: var(--x-radius-md); padding: 10px 12px; cursor: pointer; color: var(--x-text); }
.vibe-sug:hover { border-color: var(--x-brand); }
.vibe-sug strong { display: block; font-size: 13px; margin-bottom: 2px; }
.vibe-sug span { font-size: 11px; color: var(--x-text-3); line-height: 1.45; }
.vibe-sug-q { background: transparent; }

/* 작업 로그 */
.vibe-tools { border: 1px solid var(--x-border); border-radius: var(--x-radius-md); padding: 6px 12px; background: var(--x-elevated); }
.vibe-tools-head { display: flex; justify-content: space-between; align-items: center; font-size: 12px; font-weight: 700; padding: 8px 0 4px; }
.vibe-charged { font-size: 11px; color: var(--x-brand); font-weight: 600; }
.vibe-tool { border-top: 1px solid var(--x-hover); }
.vibe-tool-head { width: 100%; min-height: 44px; display: flex; align-items: center; gap: 8px; background: none; border: 0; color: var(--x-text); cursor: pointer; padding: 6px 0; text-align: left; font-size: 13px; }
.vibe-tool-icon { flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: var(--x-hover); color: var(--x-text-dim); }
.vibe-tool.done .vibe-tool-icon { color: var(--x-success); }
.vibe-tool.running .vibe-tool-icon { color: var(--x-brand); }
.vibe-tool.failed .vibe-tool-icon { color: var(--x-error); }
.vibe-tool-title { flex: 1; min-width: 0; font-weight: 500; }
.vibe-tool.wait .vibe-tool-title { color: var(--x-text-dim); }
.vibe-tool-credit { font-size: 11px; color: var(--x-brand); font-weight: 600; flex-shrink: 0; }
.vibe-tool-status { font-size: 11px; color: var(--x-text-3); flex-shrink: 0; }
.vibe-tool.running .vibe-tool-status { color: var(--x-brand); }
.vibe-tool.failed .vibe-tool-status { color: var(--x-error); }
.vibe-tool-chevron { flex-shrink: 0; color: var(--x-text-dim); transition: transform 0.2s; }
.vibe-tool-chevron.open { transform: rotate(180deg); }
.vibe-tool-detail { padding: 0 0 12px 32px; }
.vibe-tool-detail p { margin: 0; font-size: 12px; color: var(--x-text-2); line-height: 1.55; }
.vibe-progress { height: 8px; background: var(--x-border); border-radius: var(--x-radius-pill); overflow: hidden; margin-top: 10px; }
.vibe-bar { height: 100%; background: var(--x-brand); border-radius: var(--x-radius-pill); transition: width 0.45s; }
.vibe-progress-label { display: flex; gap: 5px; font-size: 12px; color: var(--x-text-soft); margin: 8px 0 0; }

/* 카드 공통 */
.vibe-card { border: 1px solid var(--x-border); border-radius: var(--x-radius-md); padding: 14px; background: var(--x-elevated); }
.vibe-quote { border-color: var(--x-brand); }
.vibe-card-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
.vibe-card-title { font-size: 14px; font-weight: 700; margin: 0 0 6px; }
.vibe-running-title { display: flex; align-items: center; gap: 8px; }
.vibe-card-head .vibe-card-title { margin: 0; }
.vibe-card-desc { font-size: 12px; color: var(--x-text-soft); margin: 0 0 10px; line-height: 1.55; }
.vibe-countdown { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; color: var(--x-text-3); background: var(--x-panel); border: 1px solid var(--x-border); border-radius: var(--x-radius-pill); padding: 4px 9px; flex-shrink: 0; }
.vibe-countdown strong { color: var(--x-brand); font-variant-numeric: tabular-nums; }
.vibe-countdown.urgent strong { color: var(--x-error); }
.vibe-rows { margin: 0; }
.vibe-rows div { display: flex; justify-content: space-between; gap: 12px; font-size: 12px; padding: 5px 0; }
.vibe-rows dt { color: var(--x-text-3); flex-shrink: 0; }
.vibe-rows dd { margin: 0; text-align: right; }
.vibe-rows-total { border-top: 1px solid var(--x-border); margin-top: 4px; padding-top: 9px !important; }
.vibe-rows-total dt { color: var(--x-text); font-weight: 700; }
.vibe-rows-total dd { color: var(--x-brand); font-weight: 800; font-size: 14px; }
.vibe-note { font-size: 11px; color: var(--x-text-3); margin: 10px 0 0; line-height: 1.55; }
.vibe-actions { display: flex; gap: 8px; margin-top: 12px; }
.vibe-btn { flex: 1; min-height: 44px; border-radius: var(--x-radius-md); padding: 9px 10px; font-size: 13px; cursor: pointer; border: 1px solid var(--x-border); }
.vibe-btn.primary { background: var(--x-brand); color: var(--x-on-brand); border-color: var(--x-brand); font-weight: 700; }
.vibe-btn.primary:hover { background: var(--x-brand-hover); }
.vibe-btn.ghost { background: transparent; color: var(--x-text); }
.vibe-btn.ghost:hover { background: var(--x-hover); }
.vibe-btn.danger { background: transparent; color: var(--x-error); border-color: var(--x-error-bg); }
.vibe-btn.danger:hover { background: rgba(255,90,79,0.08); }
.vibe-sim-link { display: block; margin: 10px auto 0; min-height: 44px; background: none; border: 0; color: var(--x-text-dim); font-size: 11px; text-decoration: underline; cursor: pointer; padding: 4px 8px; }
.vibe-failed { border-color: var(--x-error-bg); }
.vibe-refund { display: flex; align-items: center; gap: 7px; font-size: 13px; font-weight: 700; color: var(--x-success); margin: 0; }
.vibe-result-chips { margin-top: 10px; }
.vibe-saved { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; font-size: 13px; font-weight: 600; color: var(--x-success); margin: 12px 0 0; }
.vibe-saved-sub { font-size: 11px; font-weight: 400; color: var(--x-text-3); }
.vibe-result-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px; }

/* 입력 */
.vibe-composer { border-top: 1px solid var(--x-border); padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px)); background: var(--x-panel); }
.vibe-input-row { display: flex; gap: 8px; align-items: center; }
.vibe-input { flex: 1; height: 44px; background: var(--x-elevated); border: 1px solid var(--x-border); border-radius: var(--x-radius-md); color: var(--x-text); padding: 0 12px; font-size: 13px; min-width: 0; }
.vibe-input::placeholder { color: var(--x-text-dim); }
.vibe-send { width: 44px; height: 44px; flex-shrink: 0; border-radius: var(--x-radius-md); border: none; background: var(--x-brand); color: var(--x-on-brand); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
.vibe-send:disabled { background: var(--x-border); color: var(--x-text-dim); cursor: default; }
.vibe-hint { font-size: 11px; color: var(--x-text-dim); margin: 8px 0 0; }


/* 레퍼런스 첨부 */
.vibe-attach-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 8px; }
.vibe-attach-label { font-size: 11px; font-weight: 700; color: var(--x-text-3); margin-right: 2px; }
.vibe-attach-btn { min-height: 44px; display: inline-flex; align-items: center; gap: 6px; background: rgba(253,203,29,0.08); border: 1px solid rgba(253,203,29,0.45); color: var(--x-brand); border-radius: var(--x-radius-md); padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer; }
.vibe-attach-btn:hover { background: rgba(253,203,29,0.16); }
.vibe-file-input { display: none; }
.vibe-ref-empty { font-size: 11px; color: var(--x-text-dim); margin: 0 0 8px; line-height: 1.5; }
.vibe-ref-chips { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; margin-bottom: 8px; }
.vibe-ref-chip { display: flex; align-items: center; gap: 8px; flex-shrink: 0; max-width: 230px; background: var(--x-elevated); border: 1px solid var(--x-border); border-radius: var(--x-radius-md); padding: 6px 8px 6px 6px; }
.vibe-ref-thumb { width: 44px; height: 44px; border-radius: var(--x-radius-md); object-fit: cover; flex-shrink: 0; background: var(--x-panel); }
.vibe-ref-noimg { display: inline-flex; align-items: center; justify-content: center; color: var(--x-text-3); }
.vibe-ref-meta { display: flex; flex-direction: column; min-width: 0; }
.vibe-ref-tag { font-size: 11px; font-weight: 800; color: var(--x-brand); }
.vibe-ref-name { font-size: 11px; color: var(--x-text-soft); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 110px; }
.vibe-ref-btns { display: inline-flex; gap: 2px; flex-shrink: 0; }
.vibe-ref-btn { width: 28px; height: 44px; border: 0; border-radius: var(--x-radius-md); background: transparent; color: var(--x-text-3); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
.vibe-ref-btn:hover:not(:disabled) { background: var(--x-border); color: var(--x-text); }
.vibe-ref-btn:disabled { opacity: 0.3; cursor: default; }
.vibe-ref-del:hover { color: var(--x-error); }

/* 견적 카드 레퍼런스 썸네일 */
.vibe-rows .vibe-quote-refs { align-items: flex-start; }
.vibe-quote-ref-list { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; }
.vibe-quote-ref { display: inline-flex; align-items: center; gap: 6px; background: var(--x-panel); border: 1px solid var(--x-border); border-radius: var(--x-radius-md); padding: 4px 8px 4px 4px; max-width: 200px; }
.vibe-quote-ref img { width: 36px; height: 36px; border-radius: var(--x-radius-sm); object-fit: cover; }
.vibe-quote-ref-noimg { width: 36px; height: 36px; border-radius: var(--x-radius-sm); background: var(--x-hover); color: var(--x-text-3); display: inline-flex; align-items: center; justify-content: center; }
.vibe-quote-ref-tag { font-size: 11px; font-weight: 800; color: var(--x-brand); flex-shrink: 0; }
.vibe-quote-ref-name { font-size: 11px; color: var(--x-text-soft); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.vibe-quote-ref-count { display: block; margin-top: 6px; font-size: 11px; color: var(--x-text-3); }
.vibe-quote-ref-none { color: var(--x-text-3); }

/* 라이브러리 시트 (패널 내부) */
.vibe-lib-sheet { position: absolute; inset: 0; z-index: 20; background: var(--x-elevated); display: flex; flex-direction: column; padding: 14px 16px calc(14px + env(safe-area-inset-bottom, 0px)); animation: x-sheet-in 280ms var(--x-ease-drawer); }
.vibe-lib-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
.vibe-lib-title { font-size: 14px; font-weight: 700; margin: 0; }
.vibe-lib-sub { font-size: 12px; color: var(--x-text-3); margin: 3px 0 0; }
.vibe-lib-search { display: flex; align-items: center; gap: 8px; margin-top: 12px; background: var(--x-elevated); border: 1px solid var(--x-border); border-radius: var(--x-radius-md); padding: 0 12px; color: var(--x-text-3); }
.vibe-lib-search input { flex: 1; height: 44px; background: transparent; border: 0; color: var(--x-text); font-size: 13px; min-width: 0; outline: none; }
.vibe-lib-search input::placeholder { color: var(--x-text-dim); }
.vibe-lib-kinds { display: flex; gap: 6px; overflow-x: auto; padding: 10px 0 2px; }
.vibe-lib-kinds button { min-height: 44px; flex-shrink: 0; border-radius: var(--x-radius-pill); border: 1px solid var(--x-border); background: var(--x-elevated); color: var(--x-text-soft); font-size: 12px; font-weight: 600; padding: 0 14px; cursor: pointer; }
.vibe-lib-kinds button.active { border-color: var(--x-brand); background: rgba(253,203,29,0.12); color: var(--x-brand); }
.vibe-lib-grid { flex: 1; overflow-y: auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; padding: 10px 0; align-content: start; }
.vibe-lib-item { text-align: left; background: var(--x-card-muted); border: 1px solid var(--x-border); border-radius: var(--x-radius-md); padding: 0 0 8px; cursor: pointer; color: var(--x-text); overflow: hidden; }
.vibe-lib-item.picked { border-color: var(--x-brand); box-shadow: 0 0 0 1px var(--x-brand); }
.vibe-lib-thumb { position: relative; display: block; aspect-ratio: 16/9; background: var(--x-elevated); }
.vibe-lib-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.vibe-lib-check { position: absolute; left: 6px; top: 6px; width: 22px; height: 22px; border-radius: var(--x-radius-sm); background: var(--x-brand); color: var(--x-on-brand); display: inline-flex; align-items: center; justify-content: center; }
.vibe-lib-type { position: absolute; left: 6px; bottom: 6px; background: rgba(0,0,0,0.7); color: var(--x-white); font-size: 11px; font-weight: 600; border-radius: 5px; padding: 1px 5px; }
.vibe-lib-name { display: block; font-size: 12px; font-weight: 600; padding: 7px 8px 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.vibe-lib-proj { display: block; font-size: 11px; color: var(--x-text-3); padding: 2px 8px 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.vibe-lib-none { grid-column: 1 / -1; text-align: center; font-size: 13px; color: var(--x-text-3); padding: 40px 0; margin: 0; }
.vibe-lib-foot { display: flex; align-items: center; gap: 8px; border-top: 1px solid var(--x-border); padding-top: 12px; }
.vibe-lib-count { font-size: 13px; font-weight: 700; margin-right: auto; }
.vibe-lib-foot .vibe-btn { flex: 0 0 auto; padding: 9px 16px; }
.vibe-lib-foot .vibe-btn:disabled { opacity: 0.4; cursor: default; }

/* Beautiful UI 패턴: Thinking / Tool Chips / Approval / Prompt Bar / Loading / Streaming */
.vibe-thinking-head { width: 100%; min-height: 44px; display: flex; align-items: center; gap: 7px; background: none; border: 0; color: var(--x-text); cursor: pointer; padding: 8px 0 4px; text-align: left; font-size: 12px; font-weight: 700; }
.vibe-thinking-icon { color: var(--x-brand); flex-shrink: 0; }
.vibe-thinking-title { flex-shrink: 0; }
.vibe-thinking-meta { display: inline-flex; gap: 3px; font-size: 11px; font-weight: 500; color: var(--x-text-3); font-variant-numeric: tabular-nums; margin-right: auto; }
.vibe-tool-chips { display: flex; flex-wrap: wrap; gap: 5px; padding: 4px 0 8px; }
.vibe-tool-chip { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 600; color: var(--x-text-dim); background: var(--x-panel); border: 1px solid var(--x-border); border-radius: var(--x-radius-pill); padding: 3px 8px; }
.vibe-tool-chip.running { color: var(--x-brand); border-color: var(--x-brand); }
.vibe-tool-chip.done { color: var(--x-success); }
.vibe-tool-chip.failed { color: var(--x-error); border-color: var(--x-error-bg); }
.vibe-tool.running { background: rgba(253,203,29,0.06); border-radius: var(--x-radius-md); }
.vibe-approval-badge { font-size: 11px; font-weight: 800; color: var(--x-on-brand); background: var(--x-brand); border-radius: var(--x-radius-pill); padding: 3px 9px; flex-shrink: 0; }
.vibe-approval-chips { margin-bottom: 8px; }
.vibe-expiry { display: flex; align-items: center; gap: 8px; font-size: 11px; color: var(--x-text-3); margin-bottom: 8px; }
.vibe-expiry-track { flex: 1; height: 6px; background: var(--x-border); border-radius: var(--x-radius-pill); overflow: hidden; }
.vibe-expiry-bar { display: block; height: 100%; background: var(--x-brand); border-radius: var(--x-radius-pill); transition: width 1s linear; }
.vibe-expiry-bar.urgent { background: var(--x-error); }
.vibe-expiry strong { color: var(--x-brand); font-variant-numeric: tabular-nums; }
.vibe-ai-pointer{display:flex;align-items:center;gap:6px;margin:0;padding:6px 10px;border:1px solid var(--x-border);border-radius:var(--x-radius-pill);color:var(--x-text-2);font-size:12px;width:fit-content}
.vibe-pixel-loader { display: flex; align-items: center; gap: 10px; background: var(--x-elevated); border: 1px solid var(--x-border); border-radius: var(--x-radius-md); padding: 10px 12px; }
.vibe-pixel-grid { display: grid; grid-template-columns: repeat(4, 6px); gap: 2px; flex-shrink: 0; }
.vibe-pixel-grid i { width: 6px; height: 6px; border-radius: 1px; background: var(--x-brand); opacity: 0.15; animation: vibe-pixel 1.1s ease-in-out infinite; }
@keyframes vibe-pixel { 0%, 100% { opacity: 0.15; } 50% { opacity: 1; } }
.vibe-pixel-label { font-size: 12px; font-weight: 600; color: var(--x-text-soft); }
.vibe-pixel-elapsed { margin-left: auto; font-size: 12px; color: var(--x-brand); font-variant-numeric: tabular-nums; font-weight: 700; }
.vibe-stream-cursor { display: inline-block; width: 7px; height: 13px; margin-left: 3px; vertical-align: -2px; background: var(--x-brand); animation: vibe-cursor 0.8s steps(1) infinite; }
@keyframes vibe-cursor { 50% { opacity: 0; } }
.vibe-followups { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.vibe-followups-label { font-size: 11px; font-weight: 700; color: var(--x-text-3); }
.vibe-followup-chip { min-height: 44px; font-size: 12px; font-weight: 600; color: var(--x-text); background: var(--x-elevated); border: 1px solid var(--x-border); border-radius: var(--x-radius-pill); padding: 6px 12px; cursor: pointer; text-align: left; }
.vibe-followup-chip:hover { border-color: var(--x-brand); color: var(--x-brand); }
.vibe-promptbar { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
.vibe-prompt-btn { min-height: 44px; display: inline-flex; align-items: center; gap: 5px; background: var(--x-elevated); border: 1px solid var(--x-border); color: var(--x-text-soft); border-radius: var(--x-radius-pill); padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer; }
.vibe-prompt-btn:hover { border-color: var(--x-brand); color: var(--x-brand); }
.vibe-model-picker { margin-left: auto; display: inline-flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 700; color: var(--x-text-3); }
.vibe-model-picker select { min-height: 44px; background: var(--x-elevated); border: 1px solid var(--x-border); color: var(--x-text); border-radius: var(--x-radius-pill); padding: 6px 10px; font-size: 12px; font-weight: 600; cursor: pointer; }
.vibe-command-menu { display: flex; flex-direction: column; gap: 4px; background: var(--x-elevated); border: 1px solid var(--x-border); border-radius: var(--x-radius-md); padding: 6px; margin-bottom: 8px; }
.vibe-command-item { min-height: 44px; display: flex; align-items: baseline; gap: 8px; text-align: left; background: none; border: 0; border-radius: var(--x-radius-md); color: var(--x-text); cursor: pointer; padding: 8px 10px; }
.vibe-command-item:hover { background: var(--x-hover); }
.vibe-command-item strong { font-size: 13px; flex-shrink: 0; white-space: nowrap; word-break: keep-all; }
.vibe-command-item span { font-size: 11px; color: var(--x-text-3); }

/* 포커스 링 */
.vibe-panel button:focus-visible, .vibe-panel input:focus-visible { outline: 2px solid var(--x-brand); outline-offset: 2px; }

@media (prefers-reduced-motion: reduce) {
  .vibe-panel, .vibe-backdrop, .vibe-bar, .vibe-tool-chevron { animation: none !important; transition: none !important; }
  .vibe-spin { animation-duration: 2.4s; }
  .vibe-pixel-grid i, .vibe-stream-cursor { animation: none; opacity: 0.8; }
}
</style>
