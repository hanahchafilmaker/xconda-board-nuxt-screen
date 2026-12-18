import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import FlexCutCard from '../../app/components/FlexCutCard.vue'
import CommunityMeme from '../../app/components/CommunityMeme.vue'
import ThumbnailCardGrid from '../../app/components/blocks/ThumbnailCardGrid.vue'
import SearchFilterBar from '../../app/components/blocks/SearchFilterBar.vue'
import XButton from '../../app/components/common/XButton.vue'
import XCard from '../../app/components/common/XCard.vue'
import XChip from '../../app/components/common/XChip.vue'
import poster from '../../app/assets/img/1208/fcb47f1a6ac6b67a7f690024fe9af43a1f692f4b.webp'

const meta: Meta = { title: '패턴/카드 · 알림 · 견적' }
export default meta
type Story = StoryObj

export const CutCard: Story = {
  name: 'FlexCutCard · 컷 카드',
  render: () => ({
    components: { FlexCutCard },
    setup: () => ({
      selected: ref(0),
      cuts: [0, 1].map((i) => ({
        id: i + 1,
        img: poster,
        desc: '집 앞에서 차 안으로 이어지는 컷',
        durationSec: 5,
        dialogue: '없음',
        sound: '생활 소음',
      })),
    }),
    template: `
      <div style="display:grid;grid-template-columns:repeat(2,minmax(240px,320px));gap:12px">
        <FlexCutCard v-for="(cut, i) in cuts" :key="cut.id" :cut="cut" :index="i"
          :selected="selected === i" variant="sheet" @select="selected = i" />
      </div>`,
  }),
}

export const MemeCard: Story = {
  name: 'CommunityMeme · 밈 카드',
  render: () => ({
    components: { CommunityMeme },
    template: '<div style="width:1100px;max-width:100%;overflow:auto"><CommunityMeme device="pc" /></div>',
  }),
}

export const ThumbnailAndFilter: Story = {
  name: '썸네일 카드 · 검색 필터',
  render: () => ({
    components: { ThumbnailCardGrid, SearchFilterBar },
    setup: () => ({
      filter: ref('all'),
      items: [
        { tool: '이미지 생성', category: '이미지 · 제작', title: '이미지 생성', description: '생성' },
        { tool: 'Face Swap', category: '이미지 · 다듬기', title: '이미지 다듬기', description: '얼굴 바꾸기 / 보정 / 블렌드 / 앵글' },
        { tool: '영상 생성', category: '영상 · 제작', title: '영상', description: '연출 일반 / 컷 / 시퀀스' },
        { tool: 'Lip Sync', category: '영상 · 다듬기', title: '다듬기 오디오 탭', description: 'Lip Sync · 배경음악 생성' },
      ],
    }),
    template: `
      <div style="display:flex;flex-direction:column;gap:16px;max-width:960px">
        <SearchFilterBar v-model="filter" search-placeholder="도구 검색"
          filter-class="flex gap-2" button-variant="outline" button-class="h-8 px-3 text-[12px] text-(--x-text)" active-class="toggle-active"
          :options="[{ value: 'all', label: '전체' }, { value: 'image', label: '이미지' }, { value: 'video', label: '영상' }]" />
        <ThumbnailCardGrid :items="items" grid-class="grid grid-cols-3 gap-3" card-class="p-3" />
      </div>`,
  }),
}

export const ToastBanner: Story = {
  name: '토스트 · 배너',
  render: () => ({
    components: { XCard, XButton, XChip },
    template: `
      <div style="display:flex;flex-direction:column;gap:12px;max-width:640px">
        <XCard class="p-3" style="border-color:var(--x-warning)">
          <div style="display:flex;gap:8px;align-items:center"><XChip>경고</XChip><strong>조직 결제는 아직 열리지 않았어요</strong></div>
          <p style="font-size:13px;color:var(--x-text-2);margin:8px 0 0">개인 지갑으로 생성하거나 소유자에게 문의해 주세요.</p>
        </XCard>
        <XCard class="p-3" style="border-color:var(--x-error)">
          <div style="display:flex;gap:8px;align-items:center"><XChip>오류</XChip><strong>결제 승인이 실패했어요</strong></div>
          <p style="font-size:13px;color:var(--x-text-2);margin:8px 0 12px">입력한 내용은 그대로 남아 있어요.</p>
          <div style="display:flex;gap:8px"><XButton>다시 시도</XButton><XButton variant="secondary">닫기</XButton></div>
        </XCard>
        <div style="align-self:center;padding:10px 16px;border:1px solid var(--x-border);border-radius:999px;background:var(--x-elevated);font-size:13px">복사됨</div>
        <p style="font-size:12px;color:var(--x-text-3);margin:0">토스트는 하단 중앙, 복사 표시는 1.2초 뒤 사라진다.</p>
      </div>`,
  }),
}

export const QuotePanel: Story = {
  name: '견적 패널 · 실제 생성 길이 기준',
  render: () => ({
    components: { XCard, XButton, XChip },
    template: `
      <XCard class="p-5" style="max-width:560px">
        <div style="display:flex;justify-content:space-between;gap:16px;font-size:13px;color:var(--x-text-2)">
          <span>저장 위치 <strong style="color:var(--x-text)">안3 가족 SUV 광고 › 집 앞 → 차 안</strong></span>
          <XButton variant="secondary" size="sm">바꾸기</XButton>
        </div>
        <p style="font-size:13px;color:var(--x-text-2);margin:16px 0 4px">720p · 16:9 · 결과 길이 8초 · 여유 포함 생성 길이 10초 · 소리 켬</p>
        <p style="font-size:13px;margin:0 0 16px">개인 지갑에서 920크레딧 차감 · 차감 후 잔액 51,667</p>
        <div style="display:flex;flex-direction:column;gap:8px">
          <XButton>생성 · 920크레딧</XButton>
          <XButton variant="secondary">커뮤니티에 공유하기</XButton>
          <XButton variant="secondary">AI 제작 맡기기</XButton>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:16px;font-size:12px;color:var(--x-text-3)">
          <span>끝나면 알림</span><span>개인 지갑 잔액 52,587</span>
        </div>
        <div style="margin-top:20px">
          <div style="font-size:12px;font-weight:700;margin-bottom:8px">결과 액션</div>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px">
            <XButton>프로젝트로 보내기</XButton>
            <XButton variant="secondary">커뮤니티에 올리기</XButton>
          </div>
          <p style="font-size:12px;color:var(--x-text-3);margin:8px 0 0">툴로 보내기(다음으로 연결) 없음. 결과가 없을 때는 액션 없음. 툴로 보내기 예외는 Vibe 패널 다듬기로 보내기만 유지(Cha 2026-12-17). Flex·Blocking 보드의 비디오 제너레이터/영상 툴로 보내기는 없음.</p>
        </div>
      </XCard>`,
  }),
}
