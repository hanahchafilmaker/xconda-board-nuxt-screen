import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import XButton from '../../app/components/common/XButton.vue'
import XCard from '../../app/components/common/XCard.vue'
import XChip from '../../app/components/common/XChip.vue'
import XInput from '../../app/components/common/XInput.vue'
import XToggle from '../../app/components/common/XToggle.vue'
import { FIGMA_COMPONENTS, figmaNodeUrl } from './figma-data'

const meta: Meta = { title: '컴포넌트/피그마 부품' }
export default meta
type Story = StoryObj

// 코드 컴포넌트가 없는 피그마 부품은 현재 UI 부품으로 같은 모양을 재현하고,
// 각 항목에 피그마 링크를 붙인다. 없는 척하지 않는다.
const link = (name: string) => {
  const c = FIGMA_COMPONENTS.find((x) => x.name === name)
  return c ? figmaNodeUrl(c.id) : '#'
}
const head = (name: string, note = '') =>
  `<div style="display:flex;gap:8px;align-items:baseline;margin:0 0 10px">
     <strong style="font-size:14px">${name}</strong>
     <a href="${link(name)}" target="_blank" rel="noopener" style="font-size:12px;color:var(--x-link)">피그마</a>
     ${note ? `<span style="font-size:12px;color:var(--x-text-3)">${note}</span>` : ''}
   </div>`
const wrap = (inner: string) => `<div style="display:flex;flex-direction:column;gap:28px;max-width:860px">${inner}</div>`

export const Feedback: Story = {
  name: 'Dialog · Toast · Banner · EmptyState · Loading',
  render: () => ({
    components: { XButton, XCard, XChip },
    setup: () => ({ head }),
    template: wrap(`
      <section><div v-html="head('Dialog','확인·경고·오류·성공·삭제·크레딧·결제 7종')"></div>
        <XCard class="p-5" style="max-width:440px">
          <strong>크레딧이 부족해요</strong>
          <p style="font-size:13px;color:var(--x-text-2);margin:8px 0 16px">부족분 120크레딧. 충전하면 같은 자리에서 이어서 생성할 수 있어요.</p>
          <div style="display:flex;gap:8px;justify-content:flex-end"><XButton variant="secondary">취소</XButton><XButton>충전하기</XButton></div>
        </XCard></section>
      <section><div v-html="head('Toast','성공·오류·정보·복사됨')"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <span style="padding:10px 16px;border:1px solid var(--x-border);border-radius:999px;background:var(--x-elevated);font-size:13px">저장됐어요</span>
          <span style="padding:10px 16px;border:1px solid var(--x-error);border-radius:999px;background:var(--x-error-bg);font-size:13px">생성에 실패했어요</span>
          <span style="padding:10px 16px;border:1px solid var(--x-border);border-radius:999px;background:var(--x-elevated);font-size:13px">복사됨</span>
        </div></section>
      <section><div v-html="head('Banner','정보·경고·오류·성공 × 닫기 유무')"></div>
        <XCard class="p-3" style="border-color:var(--x-warning)"><XChip>경고</XChip> <strong style="font-size:13px">조직 결제는 아직 열리지 않았어요</strong></XCard></section>
      <section><div v-html="head('EmptyState','기록 없음·검색 결과 없음·불러오기 실패')"></div>
        <XCard class="p-6" style="text-align:center;max-width:480px">
          <strong>아직 생성 기록이 없어요</strong>
          <p style="font-size:13px;color:var(--x-text-2);margin:8px 0 16px">이미지나 영상을 만들면 결과가 여기에 자동으로 모여요.</p>
          <XButton>영상 한 컷 만들기</XButton>
        </XCard></section>
      <section><div v-html="head('Loading','대기 중·생성 중')"></div>
        <XCard class="p-4" style="max-width:480px">
          <div style="font-size:13px;margin-bottom:10px">생성 중 · 42%</div>
          <div style="height:6px;border-radius:999px;background:var(--x-elevated)"><div style="width:42%;height:100%;border-radius:999px;background:var(--x-brand)"></div></div>
        </XCard></section>
      <section><div v-html="head('InputError','오류 문구는 입력칸 바로 아래')"></div>
        <div style="max-width:360px">
          <input value="mcp.xconda" style="width:100%;height:36px;padding:0 12px;border:1px solid var(--x-error);border-radius:8px;background:var(--x-card);color:var(--x-text)" aria-label="서버 URL">
          <p style="font-size:12px;color:var(--x-error-soft);margin:6px 0 0">마지막 /mcp가 빠졌어요. 복사해서 붙여넣어 주세요.</p>
        </div></section>
    `),
  }),
}

export const ProductionParts: Story = {
  name: '견적 · 지갑 · 레퍼런스 · 프롬프트 부품',
  render: () => ({
    components: { XButton, XCard, XChip, XInput },
    setup: () => ({ head, prompt: ref('@Image1 인물이 카페 창가에 앉아 있어요') }),
    template: wrap(`
      <section><div v-html="head('QuotePanel','정상·부족·여유 포함 3상태')"></div>
        <XCard class="p-5" style="max-width:520px">
          <p style="font-size:13px;color:var(--x-text-2);margin:0 0 4px">결과 길이 8초 · 여유 포함 생성 길이 10초</p>
          <p style="font-size:13px;margin:0 0 16px">개인 지갑 920크레딧 차감 · 차감 후 51,667</p>
          <div style="display:flex;flex-direction:column;gap:8px"><XButton>생성 · 920크레딧</XButton><XButton variant="secondary">커뮤니티에 공유하기</XButton></div>
        </XCard></section>
      <section><div v-html="head('WalletBadge','개인·조직')"></div>
        <div style="display:flex;gap:8px"><XChip active>개인 ✦ 52,587</XChip><XChip>조직 ✦ 12,000</XChip></div></section>
      <section><div v-html="head('ChargeDialog')"></div>
        <XCard class="p-5" style="max-width:420px"><strong>크레딧 충전</strong>
          <p style="font-size:13px;color:var(--x-text-2);margin:8px 0 16px">충전이 끝나면 견적 화면으로 돌아와 같은 자리에서 승인해요.</p>
          <div style="display:flex;gap:8px;justify-content:flex-end"><XButton variant="secondary">취소</XButton><XButton>충전하기</XButton></div></XCard></section>
      <section><div v-html="head('ReferenceSlot','빈·채움·선택')"></div>
        <div style="display:flex;gap:8px">
          <div style="width:120px;height:90px;border:1px dashed var(--x-border-strong);border-radius:8px;display:grid;place-items:center;font-size:12px;color:var(--x-text-3)">@Image1 넣기</div>
          <div style="width:120px;height:90px;border:2px solid var(--x-brand);border-radius:8px;display:grid;place-items:center;font-size:12px">인물 시트</div>
        </div></section>
      <section><div v-html="head('ImageMentionChip')"></div>
        <div style="display:flex;gap:8px"><XChip active>@Image1</XChip><XChip>@Image2</XChip></div></section>
      <section><div v-html="head('SheetSelectCard','기본·선택')"></div>
        <div style="display:grid;grid-template-columns:repeat(2,200px);gap:8px">
          <XCard class="p-3" style="border-color:var(--x-brand)"><strong style="font-size:13px">인물 시트</strong><p style="font-size:12px;color:var(--x-text-3);margin:4px 0 0">전면·후면·얼굴</p></XCard>
          <XCard class="p-3"><strong style="font-size:13px">공간 시트</strong><p style="font-size:12px;color:var(--x-text-3);margin:4px 0 0">도면·분위기</p></XCard>
        </div></section>
      <section><div v-html="head('SheetVersion')"></div><XChip>시트 v3 · 최신</XChip></section>
      <section><div v-html="head('PromptInput','빈·채움')"></div>
        <div style="max-width:560px"><XInput v-model="prompt" aria-label="프롬프트" /></div></section>
      <section><div v-html="head('Slider','길이·강도')"></div>
        <input type="range" min="0" max="100" value="40" style="width:320px;accent-color:var(--x-brand)" aria-label="길이"></section>
      <section><div v-html="head('AspectRatioSelect')"></div>
        <div style="display:flex;gap:8px"><XChip active>16:9</XChip><XChip>9:16</XChip><XChip>1:1</XChip><XChip>4:3</XChip></div></section>
      <section><div v-html="head('ModelSelectCard','기본·선택')"></div>
        <div style="display:grid;grid-template-columns:repeat(2,220px);gap:8px">
          <XCard class="p-3" style="border-color:var(--x-brand)"><strong style="font-size:13px">Seedance 2.5</strong><p style="font-size:12px;color:var(--x-text-3);margin:4px 0 0">추천 · 720p 초당 92cr</p></XCard>
          <XCard class="p-3"><strong style="font-size:13px">Veo 3.1</strong><p style="font-size:12px;color:var(--x-text-3);margin:4px 0 0">소리 함께 생성</p></XCard>
        </div></section>
      <section><div v-html="head('Timeline')"></div>
        <div style="height:56px;border:1px solid var(--x-border);border-radius:8px;background:var(--x-card);position:relative;max-width:640px">
          <div style="position:absolute;left:12%;top:8px;bottom:8px;width:36%;border-radius:6px;background:var(--x-brand)"></div>
        </div></section>
      <section><div v-html="head('BeforeAfterSlider')"></div>
        <div style="height:160px;max-width:480px;border:1px solid var(--x-border);border-radius:8px;background:linear-gradient(90deg,var(--x-elevated) 50%,var(--x-chip) 50%);display:grid;place-items:center;font-size:12px;color:var(--x-text-3)">전 / 후</div></section>
      <section><div v-html="head('Lightbox')"></div>
        <div style="height:180px;max-width:480px;border-radius:8px;background:#000;display:grid;place-items:center;font-size:12px;color:var(--x-text-3)">크게 보기</div></section>
      <section><div v-html="head('UploadDropzone','대기·업로드 중')"></div>
        <div style="height:120px;max-width:480px;border:1px dashed var(--x-border-strong);border-radius:8px;display:grid;place-items:center;font-size:13px;color:var(--x-text-3)">이미지를 끌어다 놓거나 눌러서 넣기</div></section>
    `),
  }),
}

export const CardsAndAccount: Story = {
  name: '카드 · 계정 · 모바일 부품',
  render: () => ({
    components: { XButton, XCard, XChip, XToggle },
    setup: () => ({ head, on: ref(true) }),
    template: wrap(`
      ${['ThumbnailCard', 'ToolCard', 'ResultCard', 'ProjectCard', 'OutputCard'].map((n) => `
      <section><div v-html="head('${n}')"></div>
        <XCard class="p-3" style="max-width:320px">
          <div style="height:120px;border-radius:8px;background:var(--x-elevated);margin-bottom:10px"></div>
          <strong style="font-size:14px">${n}</strong>
          <p style="font-size:12px;color:var(--x-text-3);margin:4px 0 0">썸네일 16:9 · 제목 · 보조 설명</p>
        </XCard></section>`).join('')}
      <section><div v-html="head('GuideCard','IA v0.9 가이드 탭 순서')"></div>
        <XCard class="p-4" style="max-width:560px">
          <strong style="font-size:14px">영상 제작·영상</strong>
          <p style="font-size:12px;color:var(--x-text-3);margin:4px 0 0">탭: 이미지 준비·시트 / 이미지 제작·이미지 생성 / 이미지 다듬기·이미지 다듬기 / 영상 준비·플렉스보드 / 영상 준비·블로킹보드 / 영상 제작·영상 / 영상 다듬기 / 라이브러리 / 워크스페이스 / MCP</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><XChip>연출 일반</XChip><XChip>연출 컷 Director's Cut</XChip><XChip>연출 시퀀스 Director's Sequence</XChip></div>
          <p style="font-size:12px;color:var(--x-text-3);margin:12px 0 0">오디오는 다듬기 탭 안. 빈 영상 상자 대신 설명 카드(XCard 여백 20·모드 칩 간격 8).</p>
        </XCard></section>
      <section><div v-html="head('MemberInvite')"></div>
        <XCard class="p-4" style="max-width:440px"><strong style="font-size:14px">멤버 초대</strong>
        <p style="font-size:13px;color:var(--x-text-2);margin:8px 0 12px">초대 링크로 프로젝트에 연결해요.</p>
        <XButton>초대 링크 복사</XButton></XCard></section>
      <section><div v-html="head('OrgSwitchNotice')"></div>
        <XCard class="p-4" style="max-width:440px"><strong style="font-size:14px">조직으로 전환</strong>
        <p style="font-size:13px;color:var(--x-text-2);margin:8px 0 0">조직 결제는 간극 해소 전 비활성, 소유자만 결제해요.</p></XCard></section>
      <section><div v-html="head('StatusBadge','생성 중·완료·실패·공개·비공개')"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><XChip>생성 중</XChip><XChip active>완료</XChip><XChip>실패</XChip><XChip>공개</XChip><XChip>비공개</XChip></div></section>
      <section><div v-html="head('Tabs')"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><XButton>색보정 CineGrade AI</XButton><XButton variant="secondary">업스케일 이미지</XButton><XButton variant="secondary">업스케일 영상</XButton><XButton variant="secondary">오디오 Lip Sync</XButton><XButton variant="secondary">오디오 배경음악 생성</XButton></div></section>
      <section><div v-html="head('SortDropdown')"></div><XButton variant="secondary">최신순 ▾</XButton></section>
      <section><div v-html="head('Pagination')"></div>
        <div style="display:flex;gap:8px"><XButton variant="secondary">이전</XButton><XButton>1</XButton><XButton variant="secondary">2</XButton><XButton variant="secondary">다음</XButton></div></section>
      <section><div v-html="head('SkeletonCard')"></div>
        <XCard class="p-3" style="max-width:320px"><div style="height:120px;border-radius:8px;background:var(--x-elevated)"></div><div style="height:14px;width:60%;border-radius:6px;background:var(--x-elevated);margin-top:12px"></div></XCard></section>
      <section><div v-html="head('PricingCard','개인·조직')"></div>
        <div style="display:grid;grid-template-columns:repeat(2,220px);gap:8px">
          <XCard class="p-4"><strong>개인</strong><p style="font-size:12px;color:var(--x-text-3)">요금 카드 자리</p></XCard>
          <XCard class="p-4"><strong>조직</strong><p style="font-size:12px;color:var(--x-text-3)">요금 카드 자리</p></XCard>
        </div></section>
      <section><div v-html="head('CreditPackCard')"></div>
        <XCard class="p-4" style="max-width:280px"><strong>크레딧 팩</strong><p style="font-size:12px;color:var(--x-text-3)">확정 금액만 표시</p></XCard></section>
      <section><div v-html="head('PaymentConfirm')"></div>
        <XCard class="p-4" style="max-width:420px"><strong>결제 확인</strong>
        <div style="display:flex;gap:8px;margin-top:16px;justify-content:flex-end"><XButton variant="secondary">취소</XButton><XButton>결제하기</XButton></div></XCard></section>
      <section><div v-html="head('LoginSignup','로그인·가입')"></div>
        <XCard class="p-5" style="max-width:360px"><strong>가입하고 시작하기</strong>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:16px"><XButton>Google로 계속하기</XButton><XButton variant="secondary">이메일로 계속하기</XButton></div></XCard></section>
      <section><div v-html="head('TrialSelectCard','Flex·Blocking')"></div>
        <div style="display:grid;grid-template-columns:repeat(2,240px);gap:8px">
          <XCard class="p-4"><strong>Flex Board 체험</strong><p style="font-size:12px;color:var(--x-text-3)">대본을 컷으로 나눠요</p></XCard>
          <XCard class="p-4"><strong>Blocking Board 체험</strong><p style="font-size:12px;color:var(--x-text-3)">위치와 카메라를 잡아요</p></XCard>
        </div></section>
      <section><div v-html="head('WorkspaceSwitch')"></div><XButton variant="secondary">개인 워크스페이스 ▾</XButton></section>
      <section><div v-html="head('NotificationList')"></div>
        <XCard class="p-3" style="max-width:360px"><div style="font-size:13px;padding:8px 0;border-bottom:1px solid var(--x-border)">생성이 끝났어요</div><div style="font-size:13px;padding:8px 0">프로젝트에 초대됐어요</div></XCard></section>
      <section><div v-html="head('FaqAccordion','닫힘·열림')"></div>
        <XCard class="p-4" style="max-width:560px"><strong style="font-size:14px">크레딧은 얼마나 차감되나요?</strong>
        <p style="font-size:13px;color:var(--x-text-2);margin:8px 0 0">실제 생성 길이 기준으로 차감해요.</p></XCard></section>
      <section><div v-html="head('CopyField')"></div>
        <div style="display:flex;gap:8px;max-width:520px"><code style="flex:1;padding:10px 12px;border:1px solid var(--x-border);border-radius:8px;background:var(--x-card);font-size:13px">https://mcp.xconda.ai/mcp</code><XButton variant="secondary">복사</XButton></div></section>
      <section><div v-html="head('CodeBlock')"></div>
        <pre style="max-width:520px;padding:16px;border:1px solid var(--x-border);border-radius:8px;background:var(--x-card);font-size:13px;margin:0">Xconda로 뒷모습 만들어줘</pre></section>
      <section><div v-html="head('BottomNav')"></div>
        <div style="display:flex;justify-content:space-around;max-width:390px;padding:12px;border:1px solid var(--x-border);border-radius:8px;font-size:12px"><span>홈</span><span>스튜디오</span><span>커뮤니티</span><span>프로필</span></div></section>
      <section><div v-html="head('BottomSheet')"></div>
        <XCard class="p-4" style="max-width:390px;border-radius:16px 16px 0 0"><strong style="font-size:14px">선택하기</strong>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px"><XButton>확인</XButton><XButton variant="secondary">취소</XButton></div></XCard></section>
      <section><div v-html="head('MobileHeader')"></div>
        <div style="display:flex;align-items:center;gap:12px;max-width:390px;padding:12px;border:1px solid var(--x-border);border-radius:8px"><strong>Xconda</strong><span style="margin-left:auto;font-size:13px">개인 ✦ 52,587</span><span>☰</span></div></section>
      <section><div v-html="head('AppSidebar')"></div>
        <XCard class="p-3" style="width:220px"><div style="display:flex;flex-direction:column;gap:4px;font-size:13px"><span style="padding:8px;border-radius:6px;background:var(--x-elevated)">프로젝트</span><span style="padding:8px">라이브러리</span><span style="padding:8px">커뮤니티</span></div></XCard></section>
    `),
  }),
}
