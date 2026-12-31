<!-- Vibe AI 에이전트 패널 ('AI 제작 맡기기' 진입점이 여는 실행 패널).
     /1208 핸드오프 뷰어와 /service 프로토타입이 공유한다.
     에이전트 흐름: 요청 → 레퍼런스 첨부·생성·확정 → 프롬프트 작성 → 견적(유효 10분) → 승인 시 차감 →
     레퍼런스 없이 프롬프트만으로 영상 생성에 들어가지 않는다(인물·의상·배경 고정 기준이 먼저 필요).
     생성 중(중지·방향 수정 가능) → 완료(라이브러리 저장) / 실패 시 환불 후 재시도 (결정 68). 중지하면 남은 작업만 취소되고 환불은 약속하지 않는다.
     질문 입력은 답변만 하고 견적 카드를 띄우지 않는다.
     실제 MCP 연동이 아니라 목업 시뮬레이션이다. 부모는 open/context만 넘기고,
     결과 액션의 화면 이동은 navigate(screenN) 이벤트로 부모가 처리한다.
     진행 중·완료 상태에서는 패널을 닫았다 열어도 상태를 유지한다(작업 계속). -->
<template>
  <!-- Reka UI Drawer: PC는 우측 드로어(오른쪽 스와이프로 닫힘), 모바일은 바텀시트(아래 스와이프).
       포털 대상을 컴포넌트 자리(셸 안)로 둬서 /service의 언어 MutationObserver 범위를 벗어나지 않는다. -->
  <div ref="portalHost" class="vibe-portal-host" />
  <!-- 멀티 윈도우 (Cha 2026-12-20): PC·태블릿은 비모달 — 패널을 연 채로 화면·질문 창·플로팅 버튼을 함께 쓴다. -->
  <DrawerRoot v-if="portalReady" :open="open" :modal="isMobile" :swipe-direction="isMobile ? 'down' : 'right'" @update:open="onOpenChange">
    <DrawerPortal :to="portalHost ?? undefined">
      <DrawerOverlay v-if="isMobile" class="vibe-backdrop" />
      <DrawerContent class="vibe-panel" :class="{ 'vibe-panel-sheet': isMobile }" @interact-outside="(e) => { if (!isMobile) e.preventDefault() }" aria-label="Vibe AI 에이전트 패널">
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
              <span>AI 제작 맡기기</span>
              <span class="vibe-conn"><i class="vibe-dot" />{{ controlStatus }}</span>
            </div>
            <div class="vibe-head-btns">
              <div ref="convAnchor" class="vibe-conv-anchor">
                <XButton variant="outline" size="sm" class="vibe-mini" aria-haspopup="menu" :aria-expanded="listOpen" @click="listOpen = !listOpen">대화 목록</XButton>
              <!-- 대화 목록: 버튼 아래 떠 있는 목록. 바깥 누르기·Esc로 닫힘 -->
              <div v-if="listOpen" class="vibe-conv-list" role="menu" aria-label="대화 목록">
                <XTextButton v-for="c in sortedConversations" :key="c.id" type="button" class="vibe-conv-row" :class="{ active: c.id === activeId }" @click="loadConversation(c.id)">
                  <span class="vibe-conv-main">
                    <strong>{{ c.title }}</strong>
                    <small>{{ convTime(c.updatedAt) }} · {{ c.status }}{{ openTabs.includes(c.id) ? ' · 탭' : '' }}</small>
                  </span>
                </XTextButton>
              </div>
              </div>
              <XButton variant="outline" size="sm" class="vibe-mini" @click="newConversation">새 대화</XButton>
              <XButton variant="outline" size="sm" class="vibe-mini" :aria-expanded="settingsOpen" @click="settingsOpen = true">설정</XButton>
              <XButton variant="outline" size="icon-sm" class="vibe-mini vibe-mini-icon" aria-label="패널 닫기" @click="$emit('close')"><X :size="15" /></XButton>
            </div>
          </div>

          <!-- 플로팅 버튼 설정 모달: 헤더 설정 버튼으로 열고, 투명도·크기 조절 (Cha 2026-12-19) -->
          <div v-if="settingsOpen" class="vibe-settings-backdrop" @click.self="settingsOpen = false">
            <div class="vibe-settings-modal" role="dialog" aria-modal="true" aria-label="플로팅 버튼 설정">
              <div class="vibe-settings-head">
                <strong>설정</strong>
                <XButton variant="outline" size="icon-sm" class="vibe-mini vibe-mini-icon" aria-label="설정 닫기" @click="settingsOpen = false"><X :size="15" /></XButton>
              </div>
              <div class="vibe-fab-settings">
                <label>버튼 투명도
                  <input type="range" min="30" max="100" step="5" :value="fabOpacityPct" aria-label="플로팅 버튼 투명도" @input="setFabAppearance('opacity', $event)" />
                  <span>{{ fabOpacityPct }}%</span>
                </label>
                <label>버튼 크기
                  <input type="range" min="60" max="130" step="5" :value="fabScalePct" aria-label="플로팅 버튼 크기" @input="setFabAppearance('scale', $event)" />
                  <span>{{ fabScalePct }}%</span>
                </label>
              </div>
            </div>
          </div>

          <!-- 사이드 패널은 제작 전용 (Cha 확정 2026-12-19): 질문은 X 버튼 길게 누르기 -->
          <div class="vibe-modebar"><span class="vibe-control-status"><i class="vibe-dot" />{{ controlStatus }}</span><p class="vibe-mode-note">제작 전용 · 계획·견적 먼저 확인 · 질문은 X 버튼을 길게 누르세요</p></div>

          <!-- 제작 대화 탭 (Cha 2026-12-20): 새 대화는 플로팅 창이 아니라 패널 안 탭, 최대 3개 -->
          <div v-if="openTabs.length" class="vibe-tabs" role="tablist" aria-label="열린 제작 대화">
            <div v-for="id in openTabs" :key="id" class="vibe-tab" :class="{ active: id === activeId }">
              <XMenuItem type="button" role="tab" :aria-selected="id === activeId" class="vibe-tab-btn" @click="loadConversation(id)">{{ convById(id)?.title }}</XMenuItem>
              <XIconButton type="button" class="vibe-tab-close" aria-label="탭 닫기" @click.stop="closeTab(id)"><X :size="12" /></XIconButton>
            </div>
            <XTextButton v-if="openTabs.length < MAX_TABS" type="button" class="vibe-tab-add" aria-label="새 대화 탭" @click="newConversation">+</XTextButton>
          </div>

          <div ref="bodyRef" class="vibe-body">
            <div class="vibe-context">
              <p class="vibe-context-label">지금 보고 있는 화면</p>
              <template v-if="screenConnected">
                <p class="vibe-context-title">{{ context }}</p>
                <div class="vibe-chips"><span>선택 컷 1개</span><span v-if="attachedRefs.length"><span>레퍼런스</span> <span>{{ attachedRefs.length }}</span><span>개</span></span><span v-else>레퍼런스 필요</span><span>16:9 · 8초</span></div>
              </template>
              <template v-else>
                <p class="vibe-context-title">연결된 XCONDA 화면 없음</p>
                <p class="vibe-context-note">XCONDA 비디오 화면을 열고 툴바의 XCONDA Vibe 아이콘을 눌러 주세요. 지금 화면: {{ context }}</p>
              </template>
            </div>

            <!-- 진행 단계 스테퍼: 레퍼런스 → 프롬프트 → 견적 → 승인 → 생성 중 → 완료 -->
            <ol v-if="stage !== 'idle'" class="vibe-stepper" aria-label="에이전트 진행 단계">
              <li
                v-for="(s, i) in stepDefs"
                :key="s.key"
                :class="{ done: stepIndex > i, current: stepIndex === i, failed: (stage === 'failed' || stage === 'stopped') && i === 4 }"
                :aria-current="stepIndex === i ? 'step' : undefined"
              >
                <span class="vibe-step-dot">
                  <Check v-if="stepIndex > i" :size="11" />
                  <LoaderCircle v-else-if="stepIndex === i && (stage === 'planning' || stage === 'running' || refGenerating)" :size="11" class="vibe-spin" />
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
              <XTextButton v-for="f in followUps" :key="f" type="button" class="vibe-followup-chip" @click="submitRequest(f)">{{ f }}</XTextButton>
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
              <p class="vibe-examples-label">제작 요청 예시</p>
              <div class="vibe-suggest">
                <XTextButton type="button" class="vibe-sug" @click="submitExample(EXTENSION_EXAMPLES[0])">
                  <strong>참조로 광고 첫 컷 만들기</strong><span>화면의 참조로 광고 장면, 5초 · 16:9 · 480p</span>
                </XTextButton>
                <XTextButton type="button" class="vibe-sug" @click="submitExample(EXTENSION_EXAMPLES[1])">
                  <strong>카메라가 따라가는 세로 영상</strong><span>비 오는 밤거리 장면, 5초 · 9:16</span>
                </XTextButton>
              </div>
            </div>

            <!-- 에이전트 작업 로그: 도구 호출 단위 카드 -->
            <section v-if="tools.length" class="vibe-tools" aria-label="생각 과정">
              <XTextButton type="button" class="vibe-thinking-head" :aria-expanded="thinkingOpen" @click="thinkingOpen = !thinkingOpen">
                <Sparkles :size="14" class="vibe-thinking-icon" />
                <span class="vibe-thinking-title">생각 과정</span>
                <span class="vibe-thinking-meta"><span>{{ toolsDoneCount }}</span><span>/</span><span>{{ tools.length }}</span><span>단계</span><span>·</span><span>{{ elapsedLabel }}</span></span>
                <span v-if="charged" class="vibe-charged">✦ {{ charged.toLocaleString() }} 차감됨</span>
                <ChevronDown :size="14" class="vibe-tool-chevron" :class="{ open: thinkingOpen }" />
              </XTextButton>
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
                <XTextButton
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
                </XTextButton>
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



            <!-- 레퍼런스 단계: 첨부·생성·확정 전에는 프롬프트·견적·영상 생성으로 넘어가지 않는다 -->
            <section v-if="stage === 'reference'" class="vibe-card vibe-reference-card" aria-label="레퍼런스 정하기" @click="onReferenceCardClick">
              <div class="vibe-card-head">
                <p class="vibe-card-title">먼저 레퍼런스를 정해요</p>
                <span class="vibe-approval-badge">1단계</span>
              </div>
              <p class="vibe-card-desc">레퍼런스 없이 프롬프트만으로는 인물·의상·배경을 고정할 수 없어요. 기준 이미지를 첨부하거나 먼저 생성한 뒤, 그 레퍼런스를 @Image1로 참조해 프롬프트를 써요.</p>
              <div v-if="refGenerating" class="vibe-ref-generating" role="status">
                <LoaderCircle :size="16" class="vibe-spin" />
                <span>{{ refGeneratingLabel }}</span>
                <span class="vibe-ref-gen-model">Seedream 5.5</span>
              </div>
              <template v-else-if="attachedRefs.length">
                <div class="vibe-ref-preview-list">
                  <div v-for="(r, i) in attachedRefs" :key="r.id" class="vibe-ref-preview" :class="{ 'is-sheet': r.panels?.length }">
                    <span v-if="r.panels?.length" class="vibe-sheet-panels" :aria-label="r.name">
                      <span v-for="panel in r.panels" :key="panel.label" class="vibe-sheet-panel">
                        <img :src="panel.thumb" :alt="`${r.name} ${panel.label}`" />
                        <span>{{ panel.label }}</span>
                      </span>
                    </span>
                    <img v-else-if="r.thumb" :src="r.thumb" :alt="r.name" />
                    <span v-else class="vibe-ref-preview-noimg"><Play :size="16" /></span>
                    <span class="vibe-ref-preview-meta">
                      <span class="vibe-quote-ref-tag">{{ refTag(r, i) }}</span>
                      <span class="vibe-ref-preview-name">{{ r.name }}</span>
                    </span>
                  </div>
                </div>
                <p class="vibe-note">이 레퍼런스를 기준으로 프롬프트를 쓰고, 견적에서 다시 확인할 수 있어요.</p>
                <div class="vibe-actions">
                  <XButton variant="outline" v-if="!hasSheet('character')" class="vibe-btn" data-ref-action="sheet-character">캐릭터 시트 추가</XButton>
                  <XButton variant="outline" v-if="!hasSheet('space')" class="vibe-btn" data-ref-action="sheet-space">배경 시트 추가</XButton>
                  <XButton variant="outline" class="vibe-btn" data-ref-action="library">다른 레퍼런스 첨부</XButton>
                  <XButton class="vibe-btn" data-ref-action="confirm">이 레퍼런스로 프롬프트 쓰기</XButton>
                </div>
              </template>
              <div v-else class="vibe-ref-choices">
                <XCharacterSheet />
                <div class="vibe-sheet-choices">
                  <XTextButton type="button" class="vibe-sheet-choice" data-ref-action="sheet-character">
                    <strong>캐릭터 시트 만들기</strong>
                    <span>회색 배경 · 정면 전신 · 후면 전신 · 얼굴 클로즈업</span>
                  </XTextButton>
                  <XTextButton type="button" class="vibe-sheet-choice" data-ref-action="sheet-space">
                    <strong>배경 시트 만들기</strong>
                    <span>도면 · 분위기 레퍼런스 2종</span>
                  </XTextButton>
                </div>
                <div class="vibe-actions">
                  <XButton variant="outline" class="vibe-btn" data-ref-action="generate">첫 프레임 생성</XButton>
                  <XButton variant="outline" class="vibe-btn" data-ref-action="library">라이브러리에서 가져오기</XButton>
                  <XButton variant="outline" class="vibe-btn" data-ref-action="upload">파일 올리기</XButton>
                </div>
                <p class="vibe-note">시트·첫 프레임 생성은 Seedream 5.5 1장(✦ 13)씩 견적에 더해져요. 직접 첨부하면 추가 비용이 없어요.</p>
              </div>
            </section>

            <!-- 프롬프트 작성: 스킬 규칙 적용 + 생성 프롬프트 미리보기 -->
            <section v-if="showPromptCard" class="vibe-card vibe-prompt-card" aria-label="생성 프롬프트">
              <div class="vibe-card-head">
                <p class="vibe-card-title">생성 프롬프트</p>
                <span class="vibe-skill-badge"><Sparkles :size="12" /><span>스킬 규칙 적용</span></span>
              </div>
              <p class="vibe-card-desc">요청을 스킬 규칙에 맞춰 생성 프롬프트로 정리했어요. 승인 전에 확인하고 고칠 수 있어요.</p>
              <ul class="vibe-prompt-blocks" aria-label="프롬프트 블록 점검">
                <li v-for="b in PROMPT_BLOCKS" :key="b"><Check :size="12" /><span>{{ b }}</span></li>
              </ul>
              <div v-if="!promptEditing" class="vibe-prompt-preview">
                <p v-for="(line, i) in promptLines" :key="i"><strong>{{ line.label }}</strong><span>{{ line.text }}</span></p>
              </div>
              <textarea
                v-else
                v-model="promptDraft"
                class="vibe-prompt-edit"
                rows="7"
                aria-label="생성 프롬프트 수정"
              />
              <XTextButton type="button" class="vibe-skill-toggle" :aria-expanded="skillOpen" @click="skillOpen = !skillOpen">
                <span>적용된 스킬 규칙</span>
                <ChevronDown :size="14" class="vibe-tool-chevron" :class="{ open: skillOpen }" />
              </XTextButton>
              <ul v-if="skillOpen" class="vibe-skill-rules">
                <li v-for="r in SKILL_RULES" :key="r"><span>{{ r }}</span></li>
              </ul>
              <div class="vibe-actions">
                <XButton variant="outline" class="vibe-btn" @click="copyPrompt">프롬프트 복사</XButton>
                <XButton variant="outline" v-if="!promptEditing" class="vibe-btn" @click="startPromptEdit">직접 고치기</XButton>
                <template v-else>
                  <XButton variant="outline" class="vibe-btn" @click="promptEditing = false">취소</XButton>
                  <XButton class="vibe-btn" @click="applyPromptEdit">수정 반영</XButton>
                </template>
              </div>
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
              <div class="vibe-chips vibe-approval-chips"><span>{{ selectedModel }}</span><span>결과 {{ QUOTE_RESULT_SECONDS }}초 · 생성 {{ QUOTE_GENERATION_SECONDS }}초(여유 {{ QUOTE_BUFFER_SECONDS }}초 포함)</span><span>16:9 · 720p</span><span v-if="attachedRefs.length"><span>레퍼런스</span> <span>{{ attachedRefs.length }}</span><span>개</span></span><span v-else>레퍼런스 없음</span></div>
              <div class="vibe-expiry" role="progressbar" aria-label="견적 만료까지" :aria-valuenow="quoteLeft" aria-valuemin="0" :aria-valuemax="QUOTE_TTL">
                <span class="vibe-expiry-label">만료까지</span>
                <span class="vibe-expiry-track"><span class="vibe-expiry-bar" :class="{ urgent: quoteLeft <= 60 }" :style="{ width: (quoteLeft / QUOTE_TTL * 100) + '%' }" /></span>
                <strong>{{ quoteClock }}</strong>
              </div>
              <dl class="vibe-rows">
                <div><dt>요청</dt><dd>{{ requestText }}</dd></div>
                <div><dt>모델</dt><dd>{{ selectedModel }}</dd></div>
                <div><dt>결과 길이 · 비율 · 해상도</dt><dd>{{ QUOTE_RESULT_SECONDS }}초 · 16:9 · 720p</dd></div>
                <div><dt>생성 길이 (청구 기준)</dt><dd>{{ QUOTE_GENERATION_SECONDS }}초 · 여유 {{ QUOTE_BUFFER_SECONDS }}초 포함 실제 생성 길이로 청구</dd></div>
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
                  <span v-else class="vibe-quote-ref-none">레퍼런스 필요</span>
                </dd></div>
                <div><dt>단가</dt><dd>초당 ✦ 92 × 생성 {{ QUOTE_GENERATION_SECONDS }}초</dd></div>
                <div v-if="refGenCredit"><dt>레퍼런스 이미지 생성</dt><dd>✦ {{ refGenCredit.toLocaleString() }}</dd></div>
                <div class="vibe-rows-total"><dt>예상 크레딧</dt><dd>✦ {{ totalQuoteCredit.toLocaleString() }}</dd></div>
              </dl>
              <CostAfterLine :credits="totalQuoteCredit" />
              <p class="vibe-note">청구는 여유 구간을 포함한 실제 생성 길이 기준이에요. 승인하는 순간에만 차감되고, 생성에 실패하면 전액 환불됩니다.</p>
              <div class="vibe-actions">
                <XButton variant="outline" class="vibe-btn" @click="cancelQuote">취소</XButton>
                <XButton variant="outline" class="vibe-btn" @click="requestRevision">수정 요청</XButton>
                <XButton class="vibe-btn" @click="approveQuote">승인하고 생성</XButton>
              </div>
            </section>

            <!-- 견적 만료 -->
            <section v-if="stage === 'expired'" class="vibe-card" aria-label="견적 만료">
              <p class="vibe-card-title">견적이 만료됐어요</p>
              <p class="vibe-card-desc">유효 시간 10분이 지나 견적이 닫혔어요. 크레딧은 차감되지 않았습니다. 같은 조건으로 다시 견적을 받을 수 있어요.</p>
              <div class="vibe-actions">
                <XButton variant="outline" class="vibe-btn" @click="resetPanel">새 작업</XButton>
                <XButton class="vibe-btn" @click="requote">다시 견적 받기</XButton>
              </div>
            </section>

            <!-- 생성 중 개입 -->
            <section v-if="stage === 'running'" class="vibe-card" aria-label="생성 중">
              <p class="vibe-card-title vibe-running-title"><XcondaLogoLoader :size="22" label="생성 중" />생성 중이에요</p>
              <p class="vibe-card-desc">패널을 닫아도 작업은 계속돼요. 방향을 바꾸고 싶으면 아래에 적어주세요. 다음 단계부터 반영해요. 중지하면 남은 작업은 취소돼요.</p>
              <div class="vibe-actions">
                <XButton variant="outline" class="vibe-btn" @click="takeOver">직접 이어받기</XButton>
                <XButton variant="outline" class="vibe-btn text-(--x-error) border-(--x-error-bg)" @click="stopGeneration">중지하기</XButton>
              </div>
              <p class="vibe-card-desc">직접 이어받으면 AI가 멈추고 입력창으로 넘어가요.</p>
              <XTextButton type="button" class="vibe-sim-link" @click="failGeneration">프로토타입: 실패 상황 미리보기</XTextButton>
            </section>

            <!-- 실패: 환불 + 재시도 / 중지: 남은 작업 취소만 (결정 68) -->
            <section v-if="stage === 'failed' || stage === 'stopped'" class="vibe-card vibe-failed" aria-label="작업 중단">
              <p class="vibe-card-title">{{ stage === 'failed' ? '생성에 실패했어요' : '작업을 중지했어요' }}</p>
              <p class="vibe-card-desc">
                {{ stage === 'failed' ? '생성 중 문제가 생겨 작업을 마치지 못했어요.' : '요청하신 대로 생성을 멈췄고, 남은 작업은 취소됐어요.' }}
              </p>
              <p v-if="stage === 'failed'" class="vibe-refund"><RotateCcw :size="14" /><span>✦ {{ totalQuoteCredit.toLocaleString() }} 전액 환불됐어요</span></p>
              <div class="vibe-actions">
                <XButton variant="outline" class="vibe-btn" @click="resetPanel">새 작업</XButton>
                <XButton class="vibe-btn" @click="retryGeneration">같은 조건으로 다시 시도</XButton>
              </div>
            </section>

            <!-- 완료: 결과 + 라이브러리 연결 -->
            <section v-if="stage === 'done'" class="vibe-card vibe-result" aria-label="생성 완료">
              <p class="vibe-card-title">완성했어요</p>
              <ResultVideoPlayer />
              <div class="vibe-chips vibe-result-chips"><span>8초</span><span>16:9 · 720p</span><span>{{ selectedModel }}</span><span v-if="attachedRefs.length"><span>레퍼런스</span> <span>{{ attachedRefs.length }}</span><span>개</span></span><span v-else>레퍼런스 없음</span></div>
              <p class="vibe-saved"><FolderCheck :size="14" /><span>라이브러리에 저장됐어요</span><span class="vibe-saved-sub">프롬프트와 설정도 함께 보관돼요</span></p>
              <div class="vibe-result-actions">
                <XButton variant="outline" v-for="a in RESULT_ACTIONS" :key="a.id" class="vibe-btn" :class="a.id === 'library' ? 'primary' : 'ghost'" @click="onResultAction(a.id)">{{ a.label }}</XButton>
              </div>
            </section>

          </div>

          <div class="vibe-composer">
            <input ref="fileInputRef" type="file" accept="image/*,video/*" multiple class="vibe-file-input" aria-label="파일 올리기" @change="onFilesPicked" />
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
                  <XIconButton type="button" class="vibe-ref-btn" :disabled="i === 0" :aria-label="`${r.name} 앞으로 이동`" @click="moveRef(i, -1)"><ChevronLeft :size="13" /></XIconButton>
                  <XIconButton type="button" class="vibe-ref-btn" :disabled="i === attachedRefs.length - 1" :aria-label="`${r.name} 뒤로 이동`" @click="moveRef(i, 1)"><ChevronRight :size="13" /></XIconButton>
                  <XIconButton type="button" class="vibe-ref-btn vibe-ref-del" :aria-label="`${r.name} 삭제`" @click="removeRef(i)"><X :size="13" /></XIconButton>
                </span>
              </div>
            </div>
            <!-- 하단 축소 (Cha 2026-12-19): 레퍼런스·소스·명령·모델을 입력창 위
                 작은 아이콘 한 줄로. 기능 삭제 아님, 배치 축소. -->
            <!-- 확장 패널 요소 (2026-12-31): 만들 종류 선택 + 새 장면. 제작/질문 전환은 제작 전용 결정 유지로 넣지 않음 -->
            <div class="vibe-kindbar">
              <div class="vibe-kinds" role="group" aria-label="만들 종류">
                <XChip v-for="k in MAKE_KINDS" :key="k.id" as="button" type="button" class="vibe-kind" :class="{ active: makeKind === k.id }" :aria-pressed="makeKind === k.id" @click="makeKind = k.id">{{ k.label }}</XChip>
              </div>
              <XTextButton type="button" class="vibe-new-shot" @click="newShot">새 장면</XTextButton>
            </div>
            <div class="vibe-promptbar">
              <XChip as="button" type="button" class="vibe-prompt-btn" aria-label="레퍼런스 첨부: 라이브러리에서 가져오기" title="라이브러리에서 가져오기" @click="openLibrarySheet"><FolderOpen :size="15" /><span>라이브러리</span></XChip>
              <XChip as="button" type="button" class="vibe-prompt-btn" aria-label="레퍼런스 첨부: 파일 올리기" title="파일 올리기" @click="fileInputRef?.click()"><Upload :size="15" /><span>파일</span></XChip>
              <XChip as="button" type="button" class="vibe-prompt-btn" aria-label="라이브러리 소스 첨부" @click="openLibrarySheet"><AtSign :size="15" /><span>소스</span></XChip>
              <XChip as="button" type="button" class="vibe-prompt-btn" aria-label="명령 열기" :aria-expanded="commandOpen" @click="commandOpen = !commandOpen"><Slash :size="15" /><span>명령</span></XChip>
              <label class="vibe-model-picker">
                <span>모델</span>
                <XSelect size="sm" v-model="selectedModel" aria-label="모델">
                  <option v-for="m in MODEL_OPTIONS" :key="m" :value="m">{{ m }}</option>
                </XSelect>
              </label>
            </div>
            <div v-if="commandOpen" class="vibe-command-menu" role="menu" aria-label="명령">
              <XMenuItem v-for="c in COMMANDS" :key="c.id" type="button" role="menuitem" class="vibe-command-item" @click="runCommand(c.id)">
                <strong>{{ c.label }}</strong><span>{{ c.desc }}</span>
              </XMenuItem>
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
              <XIconButton type="button" class="vibe-send" :disabled="!panelInput.trim()" aria-label="보내기" @click="sendPanelMessage"><ArrowUp :size="16" /></XIconButton>
            </div>
            <p class="vibe-hint">{{ composerHint }} <XTextButton type="button" class="vibe-hint-toggle" :aria-expanded="hintOpen" @click="hintOpen = !hintOpen">도움말</XTextButton></p>
            <p v-if="hintOpen" class="vibe-hint vibe-hint-full">{{ composerHintFull }}</p>
          </div>

          <AssetSpecDialog
            v-if="specAlert" :rejected="specAlert.rejected" :model="selectedModel"
            :note="specAlert.mode === 'add' ? '이 파일은 레퍼런스에 넣지 않았어요. 스펙에 맞게 고친 뒤 다시 넣어 주세요.' : '그대로 두면 영상이나 이미지를 만들 때 실패할 수 있어요.'"
            :ok-label="specAlert.mode === 'add' ? '확인' : '레퍼런스에서 빼기'" :keep-label="specAlert.mode === 'add' ? undefined : '그대로 두기'"
            @close="specAlert = null" @keep="specAlert = null" @ok="onSpecOk"
          />
          <!-- 라이브러리 시트: 패널 안에서 열림(기존 카탈로그 재사용).
               LibraryReferencePanel 피커는 z-90이라 패널(z-100) 뒤에 가려져 패널 내부 시트로 둔다. -->
          <div v-if="librarySheetOpen" class="vibe-lib-sheet" role="dialog" aria-modal="true" aria-label="라이브러리에서 가져오기" @keydown.esc.stop="librarySheetOpen = false">
            <div class="vibe-lib-head">
              <div>
                <p class="vibe-lib-title">라이브러리에서 가져오기</p>
                <p class="vibe-lib-sub">쓸 에셋을 골라주세요</p>
              </div>
              <XButton variant="outline" size="icon-sm" class="vibe-mini vibe-mini-icon" aria-label="닫기" @click="librarySheetOpen = false"><X :size="15" /></XButton>
            </div>
            <label class="vibe-lib-search">
              <Search :size="15" />
              <input v-model="libraryQuery" type="search" placeholder="이름·프로젝트로 찾기" aria-label="이름·프로젝트로 찾기" />
            </label>
            <div class="vibe-lib-kinds" role="group" aria-label="종류 필터">
              <XTextButton v-for="k in libraryKinds" :key="k.id" type="button" :aria-pressed="libraryKind === k.id" :class="{ active: libraryKind === k.id }" @click="libraryKind = k.id">{{ k.label }}</XTextButton>
            </div>
            <div class="vibe-lib-grid">
              <XTextButton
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
              </XTextButton>
              <p v-if="!libraryItems.length" class="vibe-lib-none">검색 결과가 없어요</p>
            </div>
            <div class="vibe-lib-foot">
              <span class="vibe-lib-count"><span>{{ libraryPicked.size }}</span><span>개 선택됨</span></span>
              <XButton variant="outline" class="vibe-btn" @click="librarySheetOpen = false">취소</XButton>
              <XButton class="vibe-btn" :disabled="!libraryPicked.size" @click="confirmLibraryPick"><span>{{ libraryPicked.size }}</span><span>개 가져오기</span></XButton>
            </div>
          </div>
        </motion.div>
      </DrawerContent>
    </DrawerPortal>
  </DrawerRoot>

  <!-- 떼어낸 플로팅 대화창: 드래그 이동, 닫으면 목록으로 복귀(삭제 아님) -->
  <section
    v-for="w in detached" :key="w.id" class="vibe-float-win"
    :style="{ left: w.left + 'px', top: w.top + 'px', zIndex: w.z, '--q-from-w': (w.fromW ?? 84) + 'px', '--q-from-h': (w.fromH ?? 84) + 'px' }"
    :class="{ 'vibe-float-question': w.kind === 'question', 'is-closing': w.closing }"
    :aria-label="w.kind === 'question' ? '질문 대화창 (크레딧 차감 없음)' : `플로팅 대화: ${convById(w.id)?.title}`"
    @pointerdown="bringToFront(w)"
  >
    <header class="vibe-float-head" @pointerdown="startWinDrag(w, $event)">
      <strong>{{ convById(w.id)?.title }}</strong>
      <span class="vibe-float-status">{{ w.kind === 'question' ? '질문 · 크레딧 차감 없음' : convById(w.id)?.status }}</span>
      <XButton variant="outline" size="icon-sm" class="vibe-mini vibe-mini-icon" aria-label="창 닫기 (대화 목록으로 복귀)" @click="closeFloatWin(w.id)"><X :size="14" /></XButton>
    </header>
    <div class="vibe-float-body" :data-win-id="w.id">
      <div v-for="(m, i) in (convById(w.id)?.messages ?? [])" :key="i" class="vibe-msg" :class="m.role"><p>{{ m.text }}</p></div>
      <p v-if="!(convById(w.id)?.messages.length)" class="vibe-float-empty">아직 대화가 없어요. 아래에 입력해 보세요.</p>
    </div>
    <form class="vibe-float-form" @submit.prevent="sendFloatMessage(w)">
      <input v-model="w.draft" type="text" placeholder="궁금한 점을 물어보세요" aria-label="플로팅 대화 입력">
      <XTextButton type="submit">보내기</XTextButton>
    </form>
  </section>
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
import { libraryAccount } from '~/composables/useAccount'
import { assetSpecFor, checkAssets, readAssetFile, type AssetFile, type RejectedAsset } from '~/data/asset-spec'
import { VIDEO_MODELS } from '~/data/models'
import { createLibraryCatalog, type LibraryAsset } from '~/data/library-assets'
import ResultVideoPlayer from '~/components/ResultVideoPlayer.vue'
import { parseVoiceCommand, VOICE_COMMAND_HELP } from '~/composables/useVoiceCommands'
import { toast } from 'vue-sonner'
import { COMMANDS, CREATE_EXAMPLES, EXTENSION_EXAMPLES, MODEL_OPTIONS, PROMPT_BLOCKS, QUESTION_EXAMPLES, QUOTE_BUFFER_SECONDS, QUOTE_CREDIT, QUOTE_GENERATION_SECONDS, QUOTE_RESULT_SECONDS, QUOTE_TTL, SKILL_RULES } from '~/data/vibe-panel'

const props = defineProps<{ open: boolean; context: string; initialMode?: 'question' | 'create'; openNonce?: number }>()
const emit = defineEmits<{ close: []; navigate: [screen: number] }>()

const isMobile = useMediaQuery('(max-width: 480px)')
const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

const portalHost = ref<HTMLElement | null>(null)
const portalReady = ref(false)
onMounted(() => {
  portalReady.value = true
  window.addEventListener('xconda-fab-expand', onFabExpand as EventListener)
})
onUnmounted(() => window.removeEventListener('xconda-fab-expand', onFabExpand as EventListener))
function onFabExpand(e: CustomEvent<{ left: number, top: number, width?: number, height?: number }>) {
  // 길게 누르기: 질문 전용 대화창으로 확장 (크레딧 차감 없음)
  let q = conversations.value.find(c => c.mode === 'question')
  if (!q) {
    q = makeConversation()
    q.mode = 'question'
    q.title = '질문'
    conversations.value.push(q)
  }
  if (detached.value.some(w => w.id === q!.id)) return
  if (detached.value.length >= 3) { toast('플로팅 창은 최대 3개까지예요. 기존 창을 닫아 주세요.'); return }
  detachConversation(q.id, e.detail, 'question')
}

function onOpenChange(next: boolean) {
  if (!next) emit('close')
}

// ---- 에이전트 상태 ----
type Stage = 'idle' | 'reference' | 'planning' | 'quote' | 'expired' | 'running' | 'done' | 'failed' | 'stopped'
type ToolStatus = 'wait' | 'running' | 'done' | 'failed'
interface ToolEntry { id: string; title: string; detail: string; status: ToolStatus; credit?: number; expanded: boolean }
interface Message { role: 'user' | 'agent'; text: string; streaming?: boolean }


const stage = ref<Stage>('idle')
// 확장 패널 요소 (2026-12-31): 조작 상태, 화면 연결, 만들 종류
const controlStatus = computed(() => (stage.value === 'planning' || stage.value === 'running') ? 'AI가 조작 중' : '내가 조작 중')
const screenConnected = computed(() => /영상 생성/.test(props.context))
type MakeKind = 'shot' | 'character' | 'space'
const MAKE_KINDS: { id: MakeKind; label: string }[] = [
  { id: 'shot', label: '장면' },
  { id: 'character', label: '캐릭터 시트' },
  { id: 'space', label: '공간 시트' },
]
const makeKind = ref<MakeKind>('shot')
function newShot() {
  resetPanel()
  makeKind.value = 'shot'
  toast('새 장면을 시작했어요.')
  nextTick(() => inputRef.value?.focus())
}
function submitExample(text: string) {
  makeKind.value = 'shot'
  submitRequest(text)
}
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
const commandOpen = ref(false)
const hintOpen = ref(false)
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
  else if (id === 'prompt') submitRequest(CREATE_EXAMPLES[2])
  else if (id === 'question') { toast('질문은 X 버튼을 길게 눌러 주세요. 크레딧 차감 없이 답해요.') }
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
  { key: 'reference', label: '레퍼런스' },
  { key: 'prompt', label: '프롬프트' },
  { key: 'quote', label: '견적' },
  { key: 'approve', label: '승인' },
  { key: 'generate', label: '생성 중' },
  { key: 'done', label: '완료' },
]
const stepIndex = computed(() => {
  switch (stage.value) {
    case 'reference': return 0
    case 'planning': return promptTool.value && promptTool.value.status !== 'wait' ? 1 : 0
    case 'quote': case 'expired': return 2
    case 'running': case 'failed': case 'stopped': return 4
    case 'done': return 5
    default: return -1
  }
})


// ---- 프롬프트 작성 (스킬 규칙 적용 미리보기) ----
const skillOpen = ref(false)
const promptEditing = ref(false)
const promptDraft = ref('')
const promptOverride = ref('')
const promptTool = computed(() => tools.value.find(t => t.id === 'prompt'))
const showPromptCard = computed(() =>
  (stage.value === 'planning' && !!promptTool.value && promptTool.value.status !== 'wait')
  || ['quote', 'expired', 'running', 'done', 'failed', 'stopped'].includes(stage.value))
const promptLines = computed(() => {
  if (promptOverride.value) return promptOverride.value.split('\n').filter(Boolean).map(text => ({ label: '', text }))
  const refs = attachedRefs.value.length
    ? attachedRefs.value.map((r, i) => `${refTag(r, i)} ${r.name}`).join(', ')
    : '레퍼런스 확정 후 @Image1로 참조'
  return [
    { label: '씬', text: requestText.value || '요청 장면' },
    { label: '레퍼런스', text: refs },
    { label: '카메라', text: '미디엄샷, 천천히 줌인' },
    { label: '움직임', text: '인물 동작은 자연스럽게 이어지고, 배경은 고정' },
    { label: '상태 유지', text: '의상·소품·조명은 처음 상태 그대로 유지' },
  ]
})
const promptText = computed(() => promptLines.value.map(l => (l.label ? `${l.label}: ${l.text}` : l.text)).join('\n'))
function startPromptEdit() {
  promptDraft.value = promptText.value
  promptEditing.value = true
}
function applyPromptEdit() {
  promptOverride.value = promptDraft.value.trim()
  promptEditing.value = false
  const t = promptTool.value
  if (t) t.detail = '직접 고친 프롬프트를 반영했어요.'
  toast('프롬프트 수정을 반영했어요.')
  scrollToBottom()
}
async function copyPrompt() {
  try {
    await navigator.clipboard.writeText(promptText.value)
    toast('프롬프트를 복사했어요.')
  } catch {
    toast('복사에 실패했어요. 직접 선택해 복사해 주세요.')
  }
}

const quoteClock = computed(() => {
  const m = Math.floor(quoteLeft.value / 60)
  const s = quoteLeft.value % 60
  return `${m}:${String(s).padStart(2, '0')}`
})

const inputPlaceholder = computed(() => {
  if (stage.value === 'reference') return '레퍼런스를 첨부하거나 생성해 주세요'
  if (stage.value === 'running') return '방향 수정 내용을 적어주세요'
  if (stage.value === 'quote') return '수정할 내용을 적어주세요'
  if (mode.value === 'question') return '궁금한 점을 물어보세요'
  if (makeKind.value === 'character') return '캐릭터 시트로 만들 인물을 적어주세요'
  if (makeKind.value === 'space') return '공간 시트로 만들 장소를 적어주세요'
  return '무엇을 만들지 적어주세요'
})

const composerHint = computed(() => 'Enter 전송 · 말로 명령 가능')
const composerHintFull = computed(() => {
  if (stage.value === 'quote') return '첨부를 바꾸면 견적 카드의 레퍼런스 조건도 함께 바뀌어요.'
  if (mode.value === 'question') return '질문은 바로 답해요. 크레딧은 차감되지 않아요.'
  return '레퍼런스는 @Image1 순서로 참조돼요. ' + VOICE_COMMAND_HELP
})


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
  skillOpen.value = false
  promptEditing.value = false
  promptDraft.value = ''
  promptOverride.value = ''
  thinkingOpen.value = true
  elapsedMs.value = 0
  refGenerating.value = false
  refGenCredit.value = 0
}

// ---- 대화 목록·전환·플로팅 창 (Cha 확정 2026-12-19) ----
// 대화마다 맥락(메시지·단계·도구·레퍼런스)을 분리해 보관하고, 제목은 첫 요청으로 자동 생성.
// 떼어낸 창은 PC 동시 3개·모바일 1개, 닫으면 삭제가 아니라 목록으로 복귀한다.
interface Conversation {
  id: number; title: string; updatedAt: number; status: string
  messages: Message[]; stage: Stage; mode: 'question' | 'create'
  tools: ToolEntry[]; attachedRefs: unknown[]; requestText: string
  charged: number; genProgress: number; stepTimes: Record<string, string>; followUps: string[]
}
interface FloatWin { id: number; left: number; top: number; z: number; draft: string; kind: 'question' | 'create'; fromW?: number; fromH?: number; closing?: boolean }
let convSeq = 1
let winZ = 130
const conversations = ref<Conversation[]>([])
const activeId = ref(0)
const MAX_TABS = 3
const openTabs = ref<number[]>([])
const listOpen = ref(false)
const convAnchor = ref<HTMLElement | null>(null)
// 목록이 열려 있을 때만 바깥 누르기·Esc로 닫는다
function onDocPointer(e: PointerEvent) {
  if (convAnchor.value && !convAnchor.value.contains(e.target as Node)) listOpen.value = false
}
function onDocKey(e: KeyboardEvent) {
  if (e.key !== 'Escape') return
  e.stopImmediatePropagation() // 목록만 닫고 패널은 그대로
  listOpen.value = false
}
watch(listOpen, (v) => {
  if (typeof document === 'undefined') return
  if (v) { document.addEventListener('pointerdown', onDocPointer, true); window.addEventListener('keydown', onDocKey, true) }
  else { document.removeEventListener('pointerdown', onDocPointer, true); window.removeEventListener('keydown', onDocKey, true) }
})
onBeforeUnmount(() => { if (typeof document !== 'undefined') { document.removeEventListener('pointerdown', onDocPointer, true); window.removeEventListener('keydown', onDocKey, true) } })
const settingsOpen = ref(false)
// 플로팅 버튼 투명도·크기 (기본 투명도 70%·축소 크기, localStorage 유지)
const fabOpacityPct = ref(70)
const fabScalePct = ref(100)
try {
  const v = JSON.parse(localStorage.getItem('xconda-fab-appearance') || 'null')
  if (v) { fabOpacityPct.value = Math.round((v.opacity ?? 0.7) * 100); fabScalePct.value = Math.round((v.scale ?? 1) * 100) }
} catch { /* 무시 */ }
function setFabAppearance(kind: 'opacity' | 'scale', e: Event) {
  const val = Number((e.target as HTMLInputElement).value)
  if (kind === 'opacity') fabOpacityPct.value = val
  else fabScalePct.value = val
  try {
    localStorage.setItem('xconda-fab-appearance', JSON.stringify({ opacity: fabOpacityPct.value / 100, scale: fabScalePct.value / 100 }))
  } catch { /* 무시 */ }
  window.dispatchEvent(new CustomEvent('xconda-fab-appearance'))
}
const detached = ref<FloatWin[]>([])
watch(() => detached.value.length, (n) => {
  window.dispatchEvent(new CustomEvent('xconda-float-count', { detail: n }))
})
const sortedConversations = computed(() => [...conversations.value].sort((a, b) => b.updatedAt - a.updatedAt))
function convById(id: number) { return conversations.value.find(c => c.id === id) }
function stageStatus(st: Stage) {
  return st === 'running' || st === 'planning' ? '진행 중' : st === 'done' ? '완료' : st === 'failed' ? '실패' : st === 'idle' ? '대기' : '진행 중'
}
function autoTitle(msgs: Message[]) {
  const first = msgs.find(m => m.role === 'user')?.text.trim()
  return first ? (first.length > 24 ? first.slice(0, 24) + '…' : first) : ''
}
function convTime(ts: number) {
  const d = new Date(ts)
  const today = new Date().toDateString() === d.toDateString()
  const hm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  return today ? `오늘 ${hm}` : `${d.getMonth() + 1}/${d.getDate()} ${hm}`
}
function snapshotActive() {
  const c = convById(activeId.value)
  if (!c) return
  c.messages = JSON.parse(JSON.stringify(messages.value))
  c.stage = stage.value; c.mode = mode.value
  c.tools = JSON.parse(JSON.stringify(tools.value))
  c.attachedRefs = JSON.parse(JSON.stringify(attachedRefs.value))
  c.requestText = requestText.value; c.charged = charged.value
  c.genProgress = genProgress.value; c.stepTimes = { ...stepTimes.value }
  c.followUps = [...followUps.value]
  c.status = stageStatus(stage.value)
  c.title = autoTitle(c.messages) || c.title
  c.updatedAt = Date.now()
}
function makeConversation(): Conversation {
  const id = convSeq++
  return {
    id, title: `새 대화 ${id}`, updatedAt: Date.now(), status: '대기',
    messages: [], stage: 'idle', mode: mode.value, tools: [], attachedRefs: [],
    requestText: '', charged: 0, genProgress: 0, stepTimes: {}, followUps: [],
  }
}
function newConversation() {
  if (openTabs.value.length >= MAX_TABS) { toast('대화 탭은 최대 3개까지예요. 탭을 닫아 주세요.'); return }
  snapshotActive()
  const c = makeConversation()
  conversations.value.push(c)
  activeId.value = c.id
  resetPanel()
  listOpen.value = false
  openTabs.value.push(c.id)
  toast('새 대화를 시작했어요. 이전 대화는 목록에 남아 있어요.')
  scrollToBottom()
}
function closeTab(id: number) {
  const i = openTabs.value.indexOf(id)
  if (i < 0) return
  openTabs.value.splice(i, 1)
  if (id !== activeId.value) return
  const next = openTabs.value[Math.max(0, i - 1)]
  if (next != null) { loadConversation(next); return }
  listOpen.value = true
}
function loadConversation(id: number) {
  // 제작 대화는 PC·모바일 모두 패널 안 탭으로 연다 (최대 3개)
  if (!openTabs.value.includes(id)) {
    if (openTabs.value.length >= MAX_TABS) { toast('대화 탭은 최대 3개까지예요. 탭을 닫아 주세요.'); return }
    openTabs.value.push(id)
  }
  if (id === activeId.value) { listOpen.value = false; return }
  snapshotActive()
  const c = convById(id)
  if (!c) return
  clearTimers()
  activeId.value = id
  messages.value = JSON.parse(JSON.stringify(c.messages))
  stage.value = c.stage; mode.value = 'create'
  tools.value = JSON.parse(JSON.stringify(c.tools))
  attachedRefs.value = JSON.parse(JSON.stringify(c.attachedRefs))
  requestText.value = c.requestText; charged.value = c.charged
  genProgress.value = c.genProgress; stepTimes.value = { ...c.stepTimes }
  followUps.value = [...c.followUps]
  listOpen.value = false
  scrollToBottom()
}
function detachConversation(id: number, pos?: { left: number, top: number, width?: number, height?: number }, kind: 'question' | 'create' = 'create') {
  if (isMobile.value && kind !== 'question') return // 모바일 제작은 패널 안에서만, 질문 창은 길게 누르기로 확장
  const prevUpdated = convById(id)?.updatedAt
  snapshotActive()
  const c = convById(id)
  if (c && prevUpdated) c.updatedAt = prevUpdated // 목록 순서 유지
  if (detached.value.some(w => w.id === id)) { toast('이미 플로팅 창으로 떠 있어요.'); return }
  const max = 3
  if (detached.value.length >= max) {
    toast('플로팅 창은 최대 3개까지예요. 기존 창을 닫아 주세요.')
    return
  }
  const n = detached.value.length
  if (kind === 'question' && pos) {
    // X 버튼 자리에서 옆으로 길어져 게임 대화창이 된다: 오른쪽·아래 모서리 고정
    const targetW = Math.min(560, window.innerWidth - 16)
    const fromW = pos.width ?? 84
    const fromH = pos.height ?? 84
    detached.value.push({
      id, draft: '', z: ++winZ, kind, fromW, fromH,
      left: Math.min(Math.max(8, pos.left + fromW - targetW), window.innerWidth - targetW - 8),
      top: Math.min(Math.max(8, pos.top + fromH - 360), window.innerHeight - 368),
    })
    return
  }
  detached.value.push({
    id, draft: '', z: ++winZ, kind,
    left: pos ? Math.min(Math.max(8, pos.left), window.innerWidth - 380) : Math.max(12, window.innerWidth - 720 + n * 36),
    top: pos ? Math.min(Math.max(8, pos.top - 376), window.innerHeight - 480) : 96 + n * 40,
  })
  toast('대화를 플로팅 창으로 열었어요.')
}
// 멀티 윈도우 (Cha 2026-12-20): 제작 패널이 열려 있으면 플로팅 창이 패널을
// 가리지 않게 패널 왼쪽 빈 공간으로 비켜 둔다. 질문 창과 제작 패널을 함께 쓴다.
function panelLeftEdge() {
  const r = document.querySelector('.vibe-panel[data-state="open"]')?.getBoundingClientRect()
  return r && r.width > 40 && r.width < window.innerWidth * 0.9 ? r.left : null
}
function keepFloatsBesidePanel() {
  const edge = panelLeftEdge()
  if (edge == null) return
  document.querySelectorAll<HTMLElement>('.vibe-float-win').forEach((el) => {
    const w = detached.value[[...document.querySelectorAll('.vibe-float-win')].indexOf(el)]
    if (!w) return
    const width = el.getBoundingClientRect().width
    if (w.left + width > edge - 12) w.left = Math.max(8, edge - width - 12)
  })
}
watch(() => props.open, (v) => { if (v) setTimeout(keepFloatsBesidePanel, 480) })
watch(() => detached.value.length, () => nextTick(keepFloatsBesidePanel))
function closeFloatWin(id: number) {
  const w = detached.value.find(x => x.id === id)
  if (w?.kind === 'question' && !w.closing) {
    // X 버튼으로 다시 줄어드는 모션 뒤 제거 (버튼 복귀)
    w.closing = true
    setTimeout(() => { detached.value = detached.value.filter(x => x.id !== id) }, 280)
    return
  }
  detached.value = detached.value.filter(x => x.id !== id)
  toast('창을 닫았어요. 대화는 목록에 그대로 있어요.')
}
function bringToFront(w: FloatWin) { w.z = ++winZ }
function startWinDrag(w: FloatWin, e: PointerEvent) {
  if ((e.target as HTMLElement).closest('button')) return
  const sx = e.clientX - w.left
  const sy = e.clientY - w.top
  const move = (ev: PointerEvent) => {
    w.left = Math.min(Math.max(8, ev.clientX - sx), window.innerWidth - 120)
    w.top = Math.min(Math.max(8, ev.clientY - sy), window.innerHeight - 80)
  }
  const up = () => {
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', up)
  }
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', up)
}
// 최신 대화로 바로 스크롤 (Cha 2026-12-19): 새 메시지가 오면 창 본문을 맨 아래로.
function scrollFloatToBottom(id: FloatWin['id']) {
  nextTick(() => {
    const el = document.querySelector(`.vibe-float-body[data-win-id="${id}"]`)
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduceMotion.value ? 'auto' : 'smooth' })
  })
}
watch(() => conversations.value.map(c => c.messages.length).join(','), () => {
  detached.value.forEach(w => scrollFloatToBottom(w.id))
})
function sendFloatMessage(w: FloatWin) {
  const text = w.draft.trim()
  const c = convById(w.id)
  if (!text || !c) return
  w.draft = ''
  c.messages.push({ role: 'user', text })
  c.title = autoTitle(c.messages) || c.title
  c.status = '진행 중'; c.updatedAt = Date.now()
  if (w.id === activeId.value) messages.value = JSON.parse(JSON.stringify(c.messages))
  later(() => {
    c.messages.push({ role: 'agent', text: w.kind === 'question' ? answerQuestion(text) : '이 대화 맥락으로 이어서 처리할게요.' })
    c.status = '대기'; c.updatedAt = Date.now()
    if (w.id === activeId.value) messages.value = JSON.parse(JSON.stringify(c.messages))
  }, 700)
}
watch(messages, () => {
  const c = convById(activeId.value)
  if (!c) return
  c.title = autoTitle(messages.value) || c.title
  c.status = stageStatus(stage.value)
  c.updatedAt = Date.now()
}, { deep: true })
onMounted(() => {
  const c = makeConversation()
  conversations.value = [c]
  activeId.value = c.id
  openTabs.value = [c.id]
})

// 열릴 때: 맥락 버튼이 지정한 모드로 열고, 대화 맥락은 닫았다 열어도 유지한다.
// 초기화는 '새 작업' 버튼으로만 한다. 단, 진행 중·완료 작업이 있으면
// 모드를 제작으로 고정해 작업 흐름이 끊기지 않게 한다.
watch([() => props.open, () => props.openNonce], ([next]) => {
  if (!next) return
  listOpen.value = false // 패널은 대화 화면으로 열고, 목록은 버튼으로 연다 (2026-12-23)
  mode.value = 'create' // 사이드 패널은 제작 전용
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
    // 패널은 제작 전용: 질문은 길게 누르기 대화창으로 안내한다.
    later(() => {
      streamAgentMessage('질문은 X 버튼을 길게 누르면 열리는 질문 대화창에서 답해요. 크레딧은 차감되지 않아요. 제작을 맡기실 장면을 적어 주세요.', [CREATE_EXAMPLES[0]])
    }, 450)
    scrollToBottom()
    return
  }

  mode.value = 'create'
  requestText.value = trimmed
  // 레퍼런스 게이트: 기준 이미지 없이 프롬프트·영상 생성으로 바로 가지 않는다.
  if (!attachedRefs.value.length) startReferenceStep()
  else startPlanning()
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
      case 'mode': toast(cmd.mode === 'question' ? '질문은 X 버튼을 길게 눌러 주세요.' : '이 패널은 제작 전용이에요.'); return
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
  const kindLabel = MAKE_KINDS.find(k => k.id === makeKind.value)?.label
  submitRequest(makeKind.value === 'shot' || !kindLabel ? text : `[${kindLabel}] ${text}`)
}

// ---- 레퍼런스 첨부 (라이브러리 / 파일 올리기) ----
interface AttachedRef { id: string; name: string; thumb: string; kind: string; source: 'library' | 'upload' | 'generated'; file?: AssetFile; sheet?: 'character' | 'space'; panels?: { label: string; thumb: string }[] }
const attachedRefs = ref<AttachedRef[]>([])
const refGenerating = ref(false)
const refGeneratingLabel = ref('첫 프레임 레퍼런스 생성 중')
const refGenCredit = ref(0) // 생성한 레퍼런스 1장 = Seedream 5.5 ✦13 (직접 첨부 시 0)
const totalQuoteCredit = computed(() => QUOTE_CREDIT + refGenCredit.value)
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
  if (gone?.source === 'generated') refGenCredit.value = attachedRefs.value.filter(r => r.source === 'generated').length * 13
  // 생성 전에 마지막 레퍼런스를 지우면 프롬프트·견적을 무효로 하고 레퍼런스 단계로 돌아간다.
  if (!attachedRefs.value.length && ['planning', 'quote', 'expired'].includes(stage.value)) {
    clearTimers()
    tools.value = []
    stepTimes.value = {}
    messages.value.push({ role: 'agent', text: '레퍼런스가 없어져서 프롬프트와 견적을 멈췄어요. 기준 이미지를 다시 정해 주세요.' })
    stage.value = 'reference'
    scrollToBottom()
  }
}

function moveRef(i: number, dir: -1 | 1) {
  const j = i + dir
  if (j < 0 || j >= attachedRefs.value.length) return
  const next = [...attachedRefs.value]
  const current = next[i]
  const target = next[j]
  if (!current || !target) return
  next[i] = target
  next[j] = current
  attachedRefs.value = next
}

// 에셋 스펙 경고 (2026-12-27): 안 맞는 파일은 첨부하지 않고 이유를 보여 준다. 모델을 바꿔 안 맞게 된 것은 사용자가 고른다.
const specModel = computed(() => VIDEO_MODELS.find(m => m.label === selectedModel.value)?.id ?? '')
const specAlert = ref<{ mode: 'add' | 'slots'; rejected: RejectedAsset<AttachedRef>[] } | null>(null)
watch(selectedModel, () => {
  const { rejected } = checkAssets(attachedRefs.value, assetSpecFor(specModel.value))
  specAlert.value = rejected.length ? { mode: 'slots', rejected } : null
})
function onSpecOk() {
  const alert = specAlert.value
  specAlert.value = null
  if (alert?.mode !== 'slots') return
  for (const { item } of alert.rejected) {
    const i = attachedRefs.value.findIndex(r => r.id === item.id)
    if (i >= 0) removeRef(i)
  }
}

async function onFilesPicked(e: Event) {
  const input = e.target as HTMLInputElement
  const files = Array.from(input.files ?? [])
  input.value = ''
  const read = await Promise.all(files.map(async raw => ({ raw, name: raw.name, file: await readAssetFile(raw) })))
  const picked: AttachedRef[] = read.map(({ raw: f, file }, i) => ({
    id: `upload-${Date.now()}-${i}-${f.name}`,
    name: f.name,
    file,
    // 영상 파일은 썸네일 대신 아이콘으로 표시한다(브라우저 디코딩 의존 회피).
    thumb: f.type.startsWith('image/') ? URL.createObjectURL(f) : '',
    kind: f.type.startsWith('video/') ? 'video' : 'image',
    source: 'upload' as const,
  }))
  const { ok, rejected } = checkAssets(picked, assetSpecFor(specModel.value), attachedRefs.value)
  attachRefs(ok)
  for (const { item } of rejected) if (item.thumb) URL.revokeObjectURL(item.thumb)
  if (rejected.length) specAlert.value = { mode: 'add', rejected }
}

// 라이브러리 시트: 기존 카탈로그(createLibraryCatalog)를 그대로 쓴다.
const librarySheetOpen = ref(false)
const libraryQuery = ref('')
const libraryKind = ref('all')
const libraryPicked = ref(new Set<number>())
const libraryCatalog = computed<LibraryAsset[]>(() => createLibraryCatalog(libraryAccount.value).assets)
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
  return libraryCatalog.value.filter(a =>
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
  attachRefs(libraryCatalog.value
    .filter(a => libraryPicked.value.has(a.id))
    .map(a => ({ id: `library-${a.id}`, name: a.name, thumb: a.thumb, kind: a.kind, source: 'library' as const })))
  librarySheetOpen.value = false
}

// ---- 계획 → 견적 ----
function planTools(): ToolEntry[] {
  return [
    { id: 'context', title: '화면 맥락 확인', detail: `현재 화면의 선택 컷 1개와 확정된 레퍼런스 ${attachedRefs.value.length}개를 읽었어요.`, status: 'wait', expanded: false },
    { id: 'reference', title: '레퍼런스 확정', detail: attachedRefs.value.map((r, i) => `${refTag(r, i)} ${r.name}`).join(' · ') + ' 순서로 고정했어요. 인물·의상·배경은 이 기준을 따라요.', status: 'wait', expanded: false },
    { id: 'model', title: '모델 선택 · Seedance 2.5', detail: '8초 · 16:9 · 720p 조건에 맞는 모델을 골랐어요. 레퍼런스 유지가 가능해요.', status: 'wait', expanded: false },
    { id: 'prompt', title: '프롬프트 작성', detail: '스킬 규칙(블록 구조·참조 태그·화각·상태 유지)에 맞춰 생성 프롬프트로 정리했어요. 아래 카드에서 확인할 수 있어요.', status: 'wait', expanded: false },
    { id: 'estimate', title: '견적 계산', detail: refGenCredit.value ? `결과 ${QUOTE_RESULT_SECONDS}초, 여유 ${QUOTE_BUFFER_SECONDS}초 포함 실제 생성 ${QUOTE_GENERATION_SECONDS}초 × 초당 92크레딧에 레퍼런스 생성 ${refGenCredit.value}크레딧을 더했어요. 청구는 실제 생성 길이 기준이고, 승인 전에는 차감되지 않아요.` : `결과 ${QUOTE_RESULT_SECONDS}초, 여유 ${QUOTE_BUFFER_SECONDS}초 포함 실제 생성 ${QUOTE_GENERATION_SECONDS}초 × 초당 92크레딧으로 계산했어요. 청구는 실제 생성 길이 기준이고, 승인 전에는 차감되지 않아요.`, status: 'wait', expanded: true },
  ]
}


// ---- 레퍼런스 단계 (첨부·생성·확정) ----
function startReferenceStep() {
  stage.value = 'reference'
  tools.value = []
  stepTimes.value = {}
  stamp('reference')
  messages.value.push({ role: 'agent', text: '영상부터 만들지는 않을게요. 먼저 인물·의상·배경의 기준이 될 레퍼런스를 정해 주세요. 캐릭터 시트·배경 시트를 만들거나, 첨부·첫 프레임 생성을 할 수 있어요.' })
  scrollToBottom()
}

function hasSheet(sheet: 'character' | 'space') {
  return attachedRefs.value.some(r => r.sheet === sheet)
}

function generateSheet(sheet: 'character' | 'space') {
  if (refGenerating.value || hasSheet(sheet)) return
  refGenerating.value = true
  refGeneratingLabel.value = sheet === 'character' ? '캐릭터 시트 생성 중' : '배경 시트 생성 중'
  scrollToBottom()
  later(() => {
    refGenerating.value = false
    // 목업: 라이브러리 이미지 3장을 3패널 시트로 쓴다. 실연동 시 이미지 생성(MCP) 결과 시트 1장으로 교체.
    const pool = libraryCatalog.value.filter(a => a.kind === (sheet === 'character' ? 'character' : 'background'))
    const fallback = libraryCatalog.value.filter(a => a.kind === 'image')
    const picks = [0, 1, 2].map(i => pool[i] ?? fallback[i] ?? libraryCatalog.value[i])
    const labels = sheet === 'character' ? ['정면 전신', '후면 전신', '얼굴 클로즈업'] : ['도면', '분위기']
    const name = sheet === 'character' ? '캐릭터 시트 — 정면 전신·후면 전신·얼굴 클로즈업' : '배경 시트 — 도면·분위기'
    attachedRefs.value = [
      ...attachedRefs.value,
      {
        id: `generated-${sheet}-sheet-${Date.now()}`,
        name,
        thumb: picks[0]?.thumb ?? '',
        kind: sheet === 'character' ? 'character' : 'background',
        source: 'generated' as const,
        sheet,
        panels: labels.map((label, i) => ({ label, thumb: picks[i]?.thumb ?? '' })),
      },
    ]
    refGenCredit.value = attachedRefs.value.filter(r => r.source === 'generated').length * 13
    messages.value.push({ role: 'agent', text: sheet === 'character'
      ? '캐릭터 시트를 만들었어요. 회색 배경 정면 전신·후면 전신·얼굴 클로즈업 3패널을 레퍼런스로 확정할 수 있어요.'
      : '배경 시트를 만들었어요. 도면과 분위기 레퍼런스 2종을 레퍼런스로 확정할 수 있어요.' })
    scrollToBottom()
  }, 1400)
}

function generateReference() {
  if (refGenerating.value) return
  refGenerating.value = true
  refGeneratingLabel.value = '첫 프레임 레퍼런스 생성 중'
  scrollToBottom()
  later(() => {
    refGenerating.value = false
    // 목업: 라이브러리 카탈로그 이미지 1장을 생성 결과로 쓴다. 실연동 시 Seedream 5.5 결과로 교체.
    const sample = libraryCatalog.value.find(a => a.kind === 'image') ?? libraryCatalog.value[0]
    attachedRefs.value = [
      ...attachedRefs.value.filter(r => !(r.source === 'generated' && !r.sheet)),
      { id: `generated-ref-${Date.now()}`, name: '생성한 레퍼런스 — 첫 프레임', thumb: sample?.thumb ?? '', kind: 'image', source: 'generated' as const },
    ]
    refGenCredit.value = attachedRefs.value.filter(r => r.source === 'generated').length * 13
    messages.value.push({ role: 'agent', text: '첫 프레임 레퍼런스를 만들었어요. 마음에 들면 이 레퍼런스로 프롬프트를 써요.' })
    scrollToBottom()
  }, 1400)
}

function onReferenceCardClick(e: Event) {
  const action = (e.target as HTMLElement).closest<HTMLElement>('[data-ref-action]')?.dataset.refAction
  if (action === 'sheet-character') generateSheet('character')
  else if (action === 'sheet-space') generateSheet('space')
  else if (action === 'generate') generateReference()
  else if (action === 'library') openLibrarySheet()
  else if (action === 'upload') fileInputRef.value?.click()
  else if (action === 'confirm') confirmReference()
}

function confirmReference() {
  if (!attachedRefs.value.length) {
    toast('먼저 레퍼런스를 첨부하거나 생성해 주세요.')
    return
  }
  messages.value.push({ role: 'agent', text: `레퍼런스 ${attachedRefs.value.length}개를 확정했어요. 이 기준으로 프롬프트를 쓰고 견적을 계산할게요.` })
  startPlanning()
  scrollToBottom()
}

function startPlanning() {
  elapsedMs.value = 0
  startElapsed()
  thinkingOpen.value = true
  stage.value = 'planning'
  charged.value = 0
  stepTimes.value = {}
  stamp('reference')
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
  if (!attachedRefs.value.length) { startReferenceStep(); return }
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
  if (!attachedRefs.value.length) { startReferenceStep(); return }
  startElapsed()
  if (quoteTimer) { clearInterval(quoteTimer); quoteTimer = null }
  stage.value = 'running'
  charged.value = totalQuoteCredit.value
  stamp('approve')
  stamp('generate')
  genProgress.value = 0
  genStep.value = '작업 등록 완료'
  tools.value.push({
    id: 'generate',
    title: '영상 생성 실행 · Seedance 2.5',
    detail: '승인되어 크레딧이 차감됐고 생성 작업을 등록했어요. 실패하면 전액 환불됩니다.',
    status: 'running',
    credit: totalQuoteCredit.value,
    expanded: true,
  })
  messages.value.push({ role: 'agent', text: '승인 감사해요. 생성을 시작했어요.' })
  scrollToBottom()

  const steps = ['작업 등록 완료', '장면 생성 중', '움직임 다듬는 중', '결과 저장 중', '생성 완료']
  if (genTimer) clearInterval(genTimer)
  genTimer = setInterval(() => {
    genProgress.value = Math.min(100, genProgress.value + Math.floor(Math.random() * 7) + 5)
    genStep.value = steps[Math.min(steps.length - 1, Math.floor(genProgress.value / 22))] ?? genStep.value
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
  if (!attachedRefs.value.length) { startReferenceStep(); return }
  // 재시도는 새 견적 없이 같은 조건으로 다시 승인 흐름을 탄다.
  tools.value = tools.value.filter((t) => t.id !== 'generate' && t.id !== 'save')
  messages.value.push({ role: 'agent', text: '같은 조건으로 다시 시도할게요. 견적을 확인해주세요.' })
  stage.value = 'quote'
  stamp('quote')
  startQuoteCountdown()
  scrollToBottom()
}

// ---- 결과 액션 ----
function goResult(kind: 'library' | 'polish' | 'reference') {
  // 화면 번호는 기기 공통: 라이브러리 19, 영상 다듬기 16, 영상 생성 13
  const screen = { library: 19, polish: 16, reference: 13 }[kind]
  emit('navigate', screen)
  emit('close')
}

// 완성 카드 하단 액션 — @click 예산(컴포넌트당 50) 때문에 v-for 데이터 구동으로 합침
type ResultActionId = 'library' | 'polish' | 'reference' | 'another'
const RESULT_ACTIONS: { id: ResultActionId; label: string }[] = [
  { id: 'library', label: '라이브러리에서 보기' },
  { id: 'polish', label: '다듬기로 보내기' },
  { id: 'reference', label: '레퍼런스로 쓰기' },
  { id: 'another', label: '다른 버전 만들기' },
]
function onResultAction(id: ResultActionId) {
  if (id === 'another') anotherVersion()
  else goResult(id)
}

function anotherVersion() {
  if (!attachedRefs.value.length) { startReferenceStep(); return }
  tools.value = tools.value.filter((t) => t.id !== 'generate' && t.id !== 'save')
  charged.value = 0
  messages.value.push({ role: 'agent', text: '다른 버전을 만들게요. 견적을 확인해주세요.' })
  stage.value = 'quote'
  stamp('quote')
  startQuoteCountdown()
  scrollToBottom()
}
</script>

<style src="~/assets/css/vibe-panel.css"></style>
