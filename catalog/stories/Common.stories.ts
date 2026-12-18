import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import XButton from '../../app/components/common/XButton.vue'
import XCard from '../../app/components/common/XCard.vue'
import XChip from '../../app/components/common/XChip.vue'
import XCreditBadge from '../../app/components/common/XCreditBadge.vue'
import XDropdown from '../../app/components/common/XDropdown.vue'
import XFooter from '../../app/components/common/XFooter.vue'
import XHeader from '../../app/components/common/XHeader.vue'
import XInput from '../../app/components/common/XInput.vue'
import XModal from '../../app/components/common/XModal.vue'
import XReferenceSlot from '../../app/components/common/XReferenceSlot.vue'
import XToggle from '../../app/components/common/XToggle.vue'

const meta: Meta = { title: '컴포넌트/공통 X' }
export default meta
type Story = StoryObj

export const Buttons: Story = {
  name: 'XButton · 버튼 간격 8px',
  render: () => ({
    components: { XButton },
    template: `
      <div style="display:flex;flex-direction:column;gap:24px;max-width:560px">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <XButton>생성하기</XButton>
          <XButton variant="secondary">라이브러리에서 가져오기</XButton>
          <XButton variant="ghost">취소</XButton>
          <XButton variant="danger">삭제</XButton>
          <XButton disabled>비활성</XButton>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px">
          <XButton>생성 · 920크레딧</XButton>
          <XButton variant="secondary">커뮤니티에 공유하기</XButton>
          <XButton variant="secondary">AI 제작 맡기기</XButton>
        </div>
        <p style="font-size:12px;color:var(--x-text-3);margin:0">버튼 간격은 가로·세로 모두 8px. 겹치게 쌓지 않는다. 주요 버튼(노란 채움)은 화면당 하나, 보조 액션은 테두리형.</p>
      </div>`,
  }),
}

export const Inputs: Story = {
  name: 'XInput · XToggle · XChip',
  render: () => ({
    components: { XInput, XToggle, XChip },
    setup: () => ({ text: ref(''), sound: ref(true) }),
    template: `
      <div style="display:flex;flex-direction:column;gap:20px;max-width:420px">
        <XInput v-model="text" placeholder="프롬프트를 적어 주세요" aria-label="프롬프트" />
        <label style="display:flex;align-items:center;gap:10px;font-size:13px">
          <XToggle v-model="sound" label="소리" /> 소리 켜기
        </label>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <XChip active>선택됨</XChip><XChip>720p</XChip><XChip>16:9</XChip>
        </div>
        <p style="font-size:12px;color:var(--x-text-3);margin:0">위계 규칙: 선택 칩은 노란 채움이 아니라 테두리 강조(브랜드 테두리+밝은 글자). 노란 채움은 주요 행동(생성) 하나만.</p>
      </div>`,
  }),
}

export const DropdownPanel: Story = {
  name: 'XDropdown 패널',
  render: () => ({
    components: { XDropdown, XButton },
    template: `
      <div style="max-width:320px">
        <XDropdown class="p-1.5">
          <div style="display:flex;flex-direction:column;gap:0">
            <XButton variant="ghost" class="justify-start">이미지 · 준비 시트</XButton>
            <XButton variant="ghost" class="justify-start">이미지 · 제작 이미지 생성</XButton>
            <XButton variant="ghost" class="justify-start">이미지 · 다듬기 이미지 다듬기</XButton>
            <XButton variant="ghost" class="justify-start">영상 · 준비 스토리보드</XButton>
            <XButton variant="ghost" class="justify-start">영상 · 제작 영상</XButton>
            <XButton variant="ghost" class="justify-start">영상 · 다듬기</XButton>
          </div>
        </XDropdown>
        <p style="font-size:12px;color:var(--x-text-3)">스튜디오 6화면. 오디오는 다듬기 탭 안에 있다. 헤더 드롭다운은 한 번에 하나만 열리고, 다른 메뉴를 열거나 바깥을 누르거나 Esc를 누르면 닫힌다. 항목은 왼쪽 정렬, 높이 36, 좌우 여백 12.</p>
      </div>`,
  }),
}

export const CardAndReference: Story = {
  name: 'XCard · XReferenceSlot · 크레딧',
  render: () => ({
    components: { XCard, XReferenceSlot, XCreditBadge },
    template: `
      <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start">
        <XCard class="p-4" style="width:280px">
          <div style="font-weight:700;margin-bottom:6px">결과 카드</div>
          <p style="font-size:13px;color:var(--x-text-2);margin:0 0 12px">개인 라이브러리 자동 저장 · 프로젝트 미연결</p>
          <XCreditBadge />
        </XCard>
        <XReferenceSlot label="@Image1" name="인물 시트" />
      </div>`,
  }),
}

export const HeaderFooter: Story = {
  name: 'XHeader · XFooter (헤더 하나)',
  render: () => ({
    components: { XHeader, XFooter, XButton, XCreditBadge },
    template: `
      <div style="display:flex;flex-direction:column;gap:32px">
        <XHeader device="pc">
          <strong>Xconda</strong>
          <nav style="display:flex;gap:16px;font-size:13px;margin-left:24px">
            <span>스튜디오 ▾</span><span>가이드</span><span>허브</span><span>MCP</span>
            <span>워크스페이스</span><span>체험하기</span><span>Q&amp;A</span>
          </nav>
          <span style="margin-left:auto"><XCreditBadge /></span>
        </XHeader>
        <p style="font-size:12px;color:var(--x-text-3);margin:0">헤더는 셸 헤더 하나만 둔다. 화면 자체 헤더와 옛 메뉴(오디오 별도 등)는 두지 않고, 보드에는 도구 막대만 남긴다. Flex Board · Blocking Board · Turn은 헤더에 두지 않는다. 스튜디오 안에서만 진입한다. 스튜디오·언어·개인·조직 메뉴는 한 번에 하나만 열리고, 바깥 클릭·Esc로 닫힌다.</p>
        <XFooter>
          <div style="display:flex;gap:24px;font-size:12px;color:var(--x-text-3)">
            <strong style="color:var(--x-text)">Xconda</strong><span>Hub</span><span>회사</span><span>커뮤니티</span><span>약관</span>
          </div>
        </XFooter>
      </div>`,
  }),
}

export const Modal: Story = {
  name: 'XModal · 다이얼로그',
  render: () => ({
    components: { XModal, XButton },
    setup: () => ({ open: ref(false), kind: ref('경고') }),
    template: `
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <XButton variant="secondary" @click="kind='경고'; open=true">경고 팝업</XButton>
        <XButton variant="secondary" @click="kind='크레딧 부족'; open=true">크레딧 부족</XButton>
        <XButton variant="danger" @click="kind='삭제 확인'; open=true">삭제 확인</XButton>
        <XModal v-if="open" :label="kind" @close="open=false">
          <div style="padding:20px;max-width:440px">
            <div style="font-size:16px;font-weight:700;margin-bottom:8px">{{ kind }}</div>
            <p style="font-size:13px;color:var(--x-text-2);line-height:1.6;margin:0 0 16px">
              {{ kind === '크레딧 부족' ? '부족분 120크레딧. 충전하면 같은 자리에서 이어서 생성할 수 있어요.' : '계속할까요? 이 작업은 되돌릴 수 없어요.' }}
            </p>
            <div style="display:flex;gap:8px;justify-content:flex-end">
              <XButton variant="secondary" @click="open=false">취소</XButton>
              <XButton :variant="kind === '삭제 확인' ? 'danger' : 'primary'" @click="open=false">{{ kind === '크레딧 부족' ? '충전하기' : '확인' }}</XButton>
            </div>
          </div>
        </XModal>
      </div>`,
  }),
}
