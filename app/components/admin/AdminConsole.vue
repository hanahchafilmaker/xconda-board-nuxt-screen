<!-- 어드민 (서비스 s=47, /admin은 여기로 이동) — 서비스 공통 헤더·푸터 안에서 그린다. 기존 어드민 UI(2026-12-20)를 현재 규칙으로 다시 그림.
     · 텍스트 위계: doc/ui-typography-guide.md (눈썹 .x-eyebrow · 제목 .x-h1 · 부제 .x-subtitle,
       섹션 .x-h2, 폼 라벨 .x-label, 보조 .x-aux)
     · 버튼·카드: doc/ui-button-card-guide.md (XButton · XCard · 필터는 SegmentControl chips)
     · 색은 토큰(--x-*)만. 메뉴 아이콘은 lucide. 목업 데이터는 data/admin-mock.ts. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Component } from 'vue'
import {
  Activity, Bell, ChartColumn, Coins, Download, Eye, Lock, Megaphone, Plus,
  Receipt, ShieldAlert, Tag, TriangleAlert, Upload, Users, Wrench,
} from '@lucide/vue'
import XButton from '~/components/common/XButton.vue'
import XCard from '~/components/common/XCard.vue'
import XInput from '~/components/common/XInput.vue'
import XToggle from '~/components/common/XToggle.vue'
import SegmentControl from '~/components/SegmentControl.vue'
import AdminTable from '~/components/admin/AdminConsoleTable.vue'
import AdminScreen from '~/components/AdminScreen.vue'
import {
  ADMIN_ENV, ADMIN_GROUPS, ADMIN_HEADS, ALERT_RECIPIENTS, BLOCKING_MODES, CREDIT_POLICY, FRAUD, FUNNEL,
  MODEL_GEN, NOTICES, PAID_DETAIL, PAID_SUM, POPUPS, PRICE_POLICY, PROVIDERS, REQUEST_FILTERS, REQUESTS,
  SIGNUP_TREND, TOOL_USAGE, USER_FILTERS, USERS,
} from '~/data/admin-mock'
import type { AdminPanelId } from '~/data/admin-mock'

const ICONS: Record<string, Component> = {
  users: Users, receipt: Receipt, wrench: Wrench, shield: ShieldAlert, coins: Coins, megaphone: Megaphone,
  bell: Bell, tag: Tag, lock: Lock, alert: TriangleAlert, activity: Activity, eye: Eye, chart: ChartColumn,
}

const active = ref<AdminPanelId>('users')
const groupOf = (id: AdminPanelId) => ADMIN_GROUPS.find(g => g.items.some(i => i.id === id))!.label
const head = computed(() => ADMIN_HEADS[active.value])

// 사용자 관리
const toOptions = (list: readonly string[]) => list.map(v => ({ value: v, label: v }))
const userFilter = ref<string>('전체')
const userQuery = ref('')
const visibleUsers = computed(() => USERS.filter(u =>
  (userFilter.value === '전체' || (userFilter.value === '차단' ? u.blocked : u.status === userFilter.value && !u.blocked))
  && u.email.startsWith(userQuery.value.trim())))

// 팝업·배지·테스트 서버·알림·블로킹보드 폼 (목업: 저장 동작 없음)
const popupDays = ref('7')
const popupLink = ref('')
const popupOn = ref(true)
const promoEnd = ref('2026-12-31')
const testEmails = ref('hong@example.com\nlee@example.com')
const alertOn = ref(true)
const alertMail = ref(true)
const blockingMode = ref<string>('열기')
const waitlistUrl = ref('')
const feedbackUrl = ref('')
const guideUrl = ref('')
const flexLink = ref(false)
const usageFrom = ref('2026-12-01')
const grantOpen = ref(false) // 크레딧 일괄 지급(AdminScreen) 창

// API 이력
const requestFilter = ref<string>('전체')
const visibleRequests = computed(() => REQUESTS.filter(r => requestFilter.value === '전체' || r.status === requestFilter.value))

const statusTone = (v: string | number) => {
  const s = String(v)
  if (/^(승인|성공|게시|활성|연결됨|정상|완료|지급|동의)$/.test(s)) return 'ok'
  if (/^(대기|검토 중|생성 중|미완료|미지급)$/.test(s)) return 'warn'
  if (/^(차단|실패|오류)$/.test(s)) return 'bad'
  return ''
}
</script>

<template>
  <div class="admin">
    <div class="admin-body">
      <nav class="admin-nav" aria-label="관리 메뉴">
        <div v-for="group in ADMIN_GROUPS" :key="group.label" class="admin-nav-group">
          <p class="x-label admin-nav-label">{{ group.label }}</p>
          <button
            v-for="item in group.items" :key="item.id" type="button"
            class="admin-nav-item" :class="{ 'is-on': item.id === active }"
            :aria-current="item.id === active ? 'page' : undefined"
            @click="active = item.id"
          >
            <component :is="ICONS[item.icon]" :size="16" aria-hidden="true" />
            <span>{{ item.label }}</span>
          </button>
        </div>
      </nav>

      <main class="admin-main">
        <!-- 머리말: 눈썹 · 제목 · 부제 (모든 패널 공통) -->
        <div class="admin-head">
          <div class="min-w-0">
            <p class="x-eyebrow m-0">{{ groupOf(active) }}</p>
            <h1 class="x-h1 m-0 mt-2">{{ head.title }}</h1>
            <p class="x-subtitle m-0 mt-2">{{ head.subtitle }}</p>
          </div>
          <div class="admin-head-badges">
            <span class="x-badge admin-mock-badge">목업 데이터</span>
            <span v-if="ADMIN_ENV[active]" class="x-badge admin-env">환경 · {{ ADMIN_ENV[active] }}</span>
          </div>
        </div>

        <!-- 사용자 관리 -->
        <template v-if="active === 'users'">
          <section class="admin-section" aria-labelledby="admin-trend">
            <h2 id="admin-trend" class="x-h2 m-0">가입·인증 추이</h2>
            <AdminTable caption="일별 가입·본인 인증·인증 웰컴" :columns="SIGNUP_TREND.columns" :rows="SIGNUP_TREND.rows" />
          </section>
          <section class="admin-section" aria-labelledby="admin-users">
            <h2 id="admin-users" class="x-h2 m-0">회원 목록</h2>
            <div class="admin-toolbar">
              <SegmentControl v-model="userFilter" variant="chips" size="sm" aria-label="회원 상태" :options="toOptions(USER_FILTERS)" />
              <XInput v-model="userQuery" class="admin-search" placeholder="이메일 앞부분으로 검색" aria-label="이메일 앞부분으로 검색" />
              <XButton variant="secondary" class="ml-auto" @click="grantOpen = true"><Coins :size="16" aria-hidden="true" />크레딧 일괄 지급</XButton>
            </div>
            <XCard class="p-0 overflow-hidden">
              <div class="admin-scroll">
                <table class="x-table admin-grid">
                  <caption class="sr-only">회원 목록</caption>
                  <thead>
                    <tr>
                      <th v-for="c in ['이름 · 이메일', '충전 크레딧', '웰컴 크레딧', '가입일', '본인 인증', '인증 웰컴', '상태', '등급', '이용약관', '개인정보 안내', '']" :key="c" scope="col" class="x-table-head">{{ c }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="u in visibleUsers" :key="u.email">
                      <td><span class="block">{{ u.name }}</span><span class="x-aux">{{ u.email }}</span></td>
                      <td>{{ u.paidCredit }}</td>
                      <td>{{ u.welcomeCredit }}</td>
                      <td>{{ u.joined }}</td>
                      <td><span class="x-badge admin-status" :data-tone="statusTone(u.verified)">{{ u.verified }}</span></td>
                      <td>{{ u.welcome }}</td>
                      <td><span class="x-badge admin-status" :data-tone="statusTone(u.blocked ? '차단' : u.status)">{{ u.blocked ? '차단' : u.status }}</span></td>
                      <td>{{ u.role }}</td>
                      <td>{{ u.terms }}</td>
                      <td>{{ u.privacy }}</td>
                      <td>
                        <XButton v-if="u.status === '대기'">승인</XButton>
                        <XButton v-else variant="secondary">승인 취소</XButton>
                      </td>
                    </tr>
                    <tr v-if="!visibleUsers.length">
                      <td colspan="11" class="x-aux admin-empty">조건에 맞는 회원이 없어요.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </XCard>
            <p class="x-aux admin-pager">1 / 3 페이지</p>
          </section>
        </template>

        <!-- 결제·사용 이력 -->
        <template v-else-if="active === 'paid'">
          <section class="admin-section" aria-labelledby="admin-paid-sum">
            <h2 id="admin-paid-sum" class="x-h2 m-0">사용자별 결제 합계</h2>
            <AdminTable caption="사용자별 결제 합계" :columns="PAID_SUM.columns" :rows="PAID_SUM.rows" />
          </section>
          <section class="admin-section" aria-labelledby="admin-paid-detail">
            <h2 id="admin-paid-detail" class="x-h2 m-0">상세 이력</h2>
            <AdminTable caption="결제 상세 이력" :columns="PAID_DETAIL.columns" :rows="PAID_DETAIL.rows">
              <template #cell="{ value, col }">
                <span v-if="col === 5" class="x-badge admin-status" :data-tone="statusTone(value)">{{ value }}</span>
                <template v-else>{{ value }}</template>
              </template>
            </AdminTable>
          </section>
        </template>

        <!-- 툴 사용 내역 -->
        <section v-else-if="active === 'tool'" class="admin-section">
          <AdminTable caption="사용자별 툴 사용" :columns="TOOL_USAGE.columns" :rows="TOOL_USAGE.rows" />
        </section>

        <!-- 이상행위 탐지 -->
        <section v-else-if="active === 'fraud'" class="admin-section">
          <AdminTable caption="이상행위 탐지 목록" :columns="FRAUD.columns" :rows="FRAUD.rows">
            <template #cell="{ value, col }">
              <span v-if="col === 2" class="x-badge admin-status" :data-tone="statusTone(value)">{{ value }}</span>
              <template v-else>{{ value }}</template>
            </template>
          </AdminTable>
        </section>

        <!-- 크레딧·가격 정책 -->
        <template v-else-if="active === 'prices'">
          <section class="admin-section" aria-labelledby="admin-credit">
            <h2 id="admin-credit" class="x-h2 m-0">기능별 차감 크레딧</h2>
            <AdminTable caption="기능별 차감 크레딧" :columns="CREDIT_POLICY.columns" :rows="CREDIT_POLICY.rows" />
          </section>
          <section class="admin-section" aria-labelledby="admin-price">
            <h2 id="admin-price" class="x-h2 m-0">요금제 가격</h2>
            <AdminTable caption="요금제 가격" :columns="PRICE_POLICY.columns" :rows="PRICE_POLICY.rows" />
          </section>
        </template>

        <!-- 공지 관리 -->
        <section v-else-if="active === 'notices'" class="admin-section">
          <div class="admin-section-head">
            <h2 class="x-h2 m-0">공지 목록</h2>
            <XButton><Plus :size="16" aria-hidden="true" />새 공지</XButton>
          </div>
          <AdminTable caption="공지 목록" :columns="NOTICES.columns" :rows="NOTICES.rows">
            <template #cell="{ value, col }">
              <span v-if="col === 1" class="x-badge admin-status" :data-tone="statusTone(value)">{{ value }}</span>
              <template v-else>{{ value }}</template>
            </template>
          </AdminTable>
        </section>

        <!-- 팝업 관리 -->
        <template v-else-if="active === 'popup'">
          <section class="admin-section">
            <div class="admin-section-head">
              <h2 class="x-h2 m-0">저장된 팝업</h2>
              <XButton><Plus :size="16" aria-hidden="true" />새로 만들기</XButton>
            </div>
            <AdminTable caption="저장된 팝업" :columns="POPUPS.columns" :rows="POPUPS.rows">
              <template #cell="{ value, col }">
                <span v-if="col === 1" class="x-badge admin-status" :data-tone="statusTone(value)">{{ value }}</span>
                <template v-else>{{ value }}</template>
              </template>
            </AdminTable>
          </section>
          <XCard class="p-5 admin-form">
            <h2 class="x-h2 m-0">팝업 내용</h2>
            <button type="button" class="admin-drop">
              <Upload :size="20" aria-hidden="true" />
              <span class="x-body-sm">이미지나 동영상을 끌어 놓거나 눌러서 고르세요</span>
            </button>
            <label class="admin-field"><span class="x-label">다시 보지 않기 일수 (N일) *</span><XInput v-model="popupDays" inputmode="numeric" /></label>
            <label class="admin-field"><span class="x-label">클릭 링크 (선택)</span><XInput v-model="popupLink" placeholder="https://" /></label>
            <div class="admin-switch"><XToggle v-model="popupOn" label="팝업 활성화" /><span class="x-body-sm">활성화</span></div>
            <div class="admin-actions"><XButton>저장</XButton></div>
          </XCard>
        </template>

        <!-- 홈 할인 배지 -->
        <XCard v-else-if="active === 'promo'" class="p-5 admin-form">
          <label class="admin-field">
            <span class="x-label">종료일</span>
            <XInput v-model="promoEnd" type="date" />
            <span class="x-aux">이날까지 보이고 다음 날 0시에 숨겨요. 비우면 배지를 끕니다.</span>
          </label>
          <div class="admin-actions"><XButton>저장</XButton><XButton variant="secondary">배지 끄기</XButton></div>
        </XCard>

        <!-- 테스트 서버 접근 -->
        <XCard v-else-if="active === 'test'" class="p-5 admin-form">
          <label class="admin-field">
            <span class="x-label">허용 이메일 (한 줄에 하나)</span>
            <textarea v-model="testEmails" rows="5" class="admin-textarea" />
          </label>
          <div class="admin-actions"><XButton>저장</XButton></div>
        </XCard>

        <!-- 생성 오류 알림 -->
        <template v-else-if="active === 'alert'">
          <XCard class="p-5 admin-form">
            <h2 class="x-h2 m-0">알림 방법</h2>
            <div class="admin-switch"><XToggle v-model="alertOn" label="알림 켜기" /><span class="x-body-sm">알림 켜기</span></div>
            <div class="admin-switch"><XToggle v-model="alertMail" label="메일로 보내기" /><span class="x-body-sm">메일로 보내기</span></div>
            <p class="x-aux m-0">Slack 발송은 준비 중이에요.</p>
          </XCard>
          <section class="admin-section" aria-labelledby="admin-recipients">
            <h2 id="admin-recipients" class="x-h2 m-0">받는 사람</h2>
            <p class="x-aux m-0">관리자 권한 계정은 자동으로 받아요.</p>
            <AdminTable caption="알림 받는 사람" :columns="['계정', '구분', '']" :rows="ALERT_RECIPIENTS.map(r => [r.account, r.kind, r.removable ? 'remove' : ''])">
              <template #cell="{ value, col }">
                <XButton v-if="col === 2 && value === 'remove'" variant="secondary">빼기</XButton>
                <template v-else-if="col !== 2">{{ value }}</template>
              </template>
            </AdminTable>
            <div class="admin-actions"><XButton>저장</XButton><XButton variant="secondary">기본값으로</XButton></div>
          </section>
        </template>

        <!-- API 이력 -->
        <template v-else-if="active === 'api'">
          <section class="admin-section" aria-labelledby="admin-providers">
            <h2 id="admin-providers" class="x-h2 m-0">공급사 연결</h2>
            <p class="x-aux m-0">5분마다 점검해요. 막대 한 칸이 1시간입니다.</p>
            <XCard class="p-0 overflow-hidden">
              <div class="admin-scroll">
                <table class="x-table admin-grid">
                  <caption class="sr-only">공급사 연결 상태</caption>
                  <thead>
                    <tr><th v-for="c in ['공급사', '상태', '응답', '마지막 점검', '마지막 연결됨', '최근 24시간', '영향 툴', '공식 상태']" :key="c" scope="col" class="x-table-head">{{ c }}</th></tr>
                  </thead>
                  <tbody>
                    <tr v-for="p in PROVIDERS" :key="p.name">
                      <td>{{ p.name }}</td>
                      <td><span class="x-badge admin-status" :data-tone="statusTone(p.status)">{{ p.status }}</span></td>
                      <td>{{ p.latency }}</td>
                      <td>{{ p.checked }}</td>
                      <td>{{ p.lastOk }}</td>
                      <td>
                        <span class="admin-uptime" role="img" :aria-label="`최근 24시간 중 ${p.hours.filter(Boolean).length}시간 연결됨`">
                          <i v-for="(ok, h) in p.hours" :key="h" :class="{ 'is-down': !ok }" />
                        </span>
                      </td>
                      <td>{{ p.tools }}</td>
                      <td>{{ p.official }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </XCard>
          </section>
          <section class="admin-section" aria-labelledby="admin-requests">
            <h2 id="admin-requests" class="x-h2 m-0">생성 요청 목록</h2>
            <SegmentControl v-model="requestFilter" variant="chips" size="sm" aria-label="요청 상태" :options="toOptions(REQUEST_FILTERS)" />
            <AdminTable
              caption="생성 요청 목록"
              :columns="['시작', '상태', '모델', '공급사', '소요', '차감 크레딧', '생성 기록 ID']"
              :rows="visibleRequests.map(r => [r.start, r.status, r.model, r.provider, r.took, r.credit, r.id])"
            >
              <template #cell="{ value, col }">
                <span v-if="col === 1" class="x-badge admin-status" :data-tone="statusTone(value)">{{ value }}</span>
                <code v-else-if="col === 6" class="x-aux">{{ value }}</code>
                <template v-else>{{ value }}</template>
              </template>
            </AdminTable>
            <div class="admin-actions"><XButton variant="secondary">더 보기</XButton></div>
          </section>
        </template>

        <!-- 블로킹보드 공개 설정 -->
        <template v-else-if="active === 'blocking'">
          <XCard class="p-5 admin-form">
            <div class="admin-field">
              <span class="x-label">카드 모드</span>
              <SegmentControl v-model="blockingMode" size="sm" aria-label="카드 모드" :options="toOptions(BLOCKING_MODES)" />
            </div>
            <label class="admin-field"><span class="x-label">대기자 등록 폼 주소 <span class="x-aux">(대기자 등록 모드에 필수)</span></span><XInput v-model="waitlistUrl" placeholder="https://" /></label>
            <label class="admin-field"><span class="x-label">피드백 폼 주소</span><XInput v-model="feedbackUrl" placeholder="https://" /></label>
            <label class="admin-field"><span class="x-label">출력 가이드 주소</span><XInput v-model="guideUrl" placeholder="https://" /></label>
            <div class="admin-switch"><XToggle v-model="flexLink" label="플렉스보드 연계 켜기" /><span class="x-body-sm">플렉스보드 연계 켜기</span></div>
            <div class="admin-actions"><XButton>저장</XButton></div>
          </XCard>
          <div class="admin-warn" role="note">
            <p class="x-h3 m-0"><TriangleAlert :size="16" aria-hidden="true" />비상시</p>
            <ul class="x-body-sm admin-warn-list">
              <li>생성은 실패하는데 크레딧이 빠짐 → "대기자 등록"으로 바꾸고 개발자에게 연락</li>
              <li>다른 기능에 장애 → "숨김"으로 바꾸고 개발자에게 연락</li>
              <li>되돌리기 → 이 화면에서 원래 모드를 다시 고르고 저장</li>
            </ul>
          </div>
        </template>

        <!-- 블로킹보드 사용 지표 -->
        <template v-else-if="active === 'usage'">
          <div class="admin-toolbar">
            <label class="admin-inline-field"><span class="x-label">시작일</span><XInput v-model="usageFrom" type="date" class="admin-date" /></label>
            <XButton variant="secondary"><Download :size="16" aria-hidden="true" />CSV 받기</XButton>
          </div>
          <section class="admin-section" aria-labelledby="admin-funnel">
            <h2 id="admin-funnel" class="x-h2 m-0">퍼널</h2>
            <AdminTable caption="블로킹보드 퍼널 (건수 · 사람 수)" :columns="FUNNEL.columns" :rows="FUNNEL.rows" />
          </section>
          <section class="admin-section" aria-labelledby="admin-model">
            <h2 id="admin-model" class="x-h2 m-0">모델별 생성</h2>
            <AdminTable caption="모델별 생성 결과" :columns="MODEL_GEN.columns" :rows="MODEL_GEN.rows" />
          </section>
        </template>
      </main>
    </div>
    <Teleport to="body"><AdminScreen v-if="grantOpen" device="pc" @close="grantOpen = false" /></Teleport>
  </div>
</template>

<style scoped>
.admin { background: var(--x-bg); color: var(--x-text); }
.admin-mock-badge { padding: var(--x-space-4) var(--x-space-10); border: 1px solid var(--x-brand); border-radius: var(--x-radius-pill); color: var(--x-brand); }

.admin-body { display: flex; min-height: calc(100dvh - 64px); max-width: 1440px; margin: 0 auto; }
.admin-nav { width: 240px; flex-shrink: 0; padding: var(--x-space-20) var(--x-space-16); border-right: 1px solid var(--x-border); display: flex; flex-direction: column; gap: var(--x-space-20); }
.admin-nav-group { display: flex; flex-direction: column; gap: var(--x-space-4); }
.admin-nav-label { margin: 0 0 var(--x-space-4); padding: 0 var(--x-space-12); color: var(--x-text-3); }
.admin-nav-item { display: flex; align-items: center; gap: var(--x-space-10); min-height: 44px; padding: 0 var(--x-space-12); border: 0; border-radius: var(--x-radius-md); background: transparent; color: var(--x-text-2); font-size: var(--x-text-sm); text-align: left; cursor: pointer; }
.admin-nav-item:hover { background: var(--x-elevated); color: var(--x-text); }
.admin-nav-item.is-on { background: color-mix(in srgb, var(--x-brand) 14%, transparent); color: var(--x-brand); font-weight: 700; }
.admin-nav-item:focus-visible { outline: 2px solid var(--x-brand); outline-offset: 2px; }

.admin-main { flex: 1; min-width: 0; padding: var(--x-space-32) var(--x-space-40) var(--x-space-64); display: flex; flex-direction: column; gap: var(--x-space-32); }
.admin-head-badges { display: flex; flex-wrap: wrap; gap: var(--x-space-8); }
.admin-head { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--x-space-16); }
.admin-env { flex-shrink: 0; padding: var(--x-space-4) var(--x-space-10); border: 1px solid var(--x-border-strong); border-radius: var(--x-radius-pill); color: var(--x-text-2); }

.admin-section { display: flex; flex-direction: column; gap: var(--x-space-12); }
.admin-section-head { display: flex; align-items: center; justify-content: space-between; gap: var(--x-space-12); }
.admin-toolbar { display: flex; align-items: flex-end; gap: var(--x-space-12); flex-wrap: wrap; }
.admin-search { width: 280px; }
.admin-date { width: 180px; }
.admin-inline-field { display: flex; flex-direction: column; gap: var(--x-space-6); }

.admin-scroll { overflow-x: auto; }
.admin-grid { width: 100%; border-collapse: collapse; }
.admin-grid th, .admin-grid td { padding: var(--x-space-12) var(--x-space-16); text-align: left; white-space: nowrap; border-bottom: 1px solid var(--x-border); vertical-align: middle; }
.admin-grid th { background: var(--x-elevated); color: var(--x-text-2); }
.admin-grid tbody tr:last-child td { border-bottom: 0; }
.admin-empty { text-align: center; padding: var(--x-space-24); }
.admin-pager { margin: 0; text-align: center; }

.admin-status { padding: var(--x-space-2) var(--x-space-8); border-radius: var(--x-radius-pill); background: var(--x-elevated); color: var(--x-text-2); }
.admin-status[data-tone="ok"] { background: color-mix(in srgb, var(--x-success) 16%, transparent); color: var(--x-success); }
.admin-status[data-tone="warn"] { background: var(--x-warning-bg); color: var(--x-warning); }
.admin-status[data-tone="bad"] { background: var(--x-error-bg); color: var(--x-error); }

.admin-form { display: flex; flex-direction: column; gap: var(--x-space-16); max-width: 640px; }
.admin-field { display: flex; flex-direction: column; gap: var(--x-space-6); }
.admin-switch { display: flex; align-items: center; gap: var(--x-space-10); }
.admin-actions { display: flex; gap: var(--x-space-8); flex-wrap: wrap; }
.admin-textarea { width: 100%; padding: var(--x-space-10) var(--x-space-12); border: 1px solid var(--x-border-strong); border-radius: var(--x-radius-md); background: var(--x-elevated); color: var(--x-text); font: inherit; font-size: var(--x-text-base); line-height: 1.6; resize: vertical; }
.admin-textarea:focus-visible { outline: 2px solid var(--x-brand); outline-offset: 1px; }
.admin-drop { display: flex; flex-direction: column; align-items: center; gap: var(--x-space-8); padding: var(--x-space-32); border: 1px dashed var(--x-border-strong); border-radius: var(--x-radius-lg); background: transparent; color: var(--x-text-2); cursor: pointer; }
.admin-drop:hover { border-color: var(--x-brand); color: var(--x-text); }

.admin-uptime { display: inline-flex; gap: 2px; }
.admin-uptime i { width: 4px; height: 14px; border-radius: 1px; background: var(--x-success); }
.admin-uptime i.is-down { background: var(--x-error); }

.admin-warn { max-width: 760px; padding: var(--x-space-16) var(--x-space-20); border: 1px solid var(--x-error-soft); border-radius: var(--x-radius-lg); background: var(--x-error-bg); }
.admin-warn .x-h3 { display: flex; align-items: center; gap: var(--x-space-8); color: var(--x-error); }
.admin-warn-list { margin: var(--x-space-8) 0 0; padding-left: var(--x-space-20); line-height: 1.7; }

@media (max-width: 1023px) {
  .admin-main { padding: var(--x-space-24) var(--x-space-20) var(--x-space-48); }
}
@media (max-width: 767px) {
  .admin-body { flex-direction: column; }
  .admin-nav { width: auto; flex-direction: row; overflow-x: auto; gap: var(--x-space-16); padding: var(--x-space-12) var(--x-space-16); border-right: 0; border-bottom: 1px solid var(--x-border); }
  .admin-nav-group { flex-direction: row; align-items: center; flex-shrink: 0; }
  .admin-nav-label { display: none; }
  .admin-nav-item { white-space: nowrap; flex-shrink: 0; }
  .admin-nav-group { width: max-content; max-width: none; }
  .admin-main { padding: var(--x-space-20) var(--x-space-16) var(--x-space-48); }
  .admin-head { flex-direction: column; }
  .admin-search, .admin-date { width: 100%; }
}
</style>
