import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import LibraryHeader from '../../app/components/library/LibraryHeader.vue'
import LibraryProjectBar from '../../app/components/library/LibraryProjectBar.vue'
import LibraryProjectMenu from '../../app/components/library/LibraryProjectMenu.vue'
import LibraryFilterBar from '../../app/components/library/LibraryFilterBar.vue'
import LibraryChip from '../../app/components/library/LibraryChip.vue'
import LibraryTab from '../../app/components/library/LibraryTab.vue'

// 라이브러리 상단 공통 컴포넌트 (2026-12-31 묶기·토큰 고정 후 두 줄로 정리).
// 첫 줄: 제목+탭+프로젝트 선택+에셋 올리기 / 둘째 줄: 검색+종류 드롭다운+정렬+보기+더보기.
// 노란 강조는 선택된 탭 하나만, 필터 선택은 중립 강조.
const meta: Meta = { title: '컴포넌트/라이브러리 상단' }
export default meta
type Story = StoryObj

const projectOptions = [
  { value: '__all__', label: '전체 프로젝트', badge: '24' },
  { value: '브랜드 필름', label: '브랜드 필름', badge: '3' },
  { value: '안3 가족 SUV 광고', label: '안3 가족 SUV 광고', badge: '12' },
]
const chips = [
  { id: 'all', label: '전체', count: 12 },
  { id: 'image', label: '이미지', count: 5 },
  { id: 'video', label: '영상', count: 4 },
  { id: 'audio', label: '오디오', count: 1 },
  { id: 'character', label: '캐릭터', count: 1 },
  { id: 'background', label: '배경', count: 1 },
]

function headerSetup(mobile = false) {
  return () => ({
    components: { LibraryHeader, LibraryProjectBar, LibraryProjectMenu, LibraryFilterBar },
    setup: () => ({
      mobile,
      tab: ref('assets'),
      projectValue: ref('브랜드 필름'),
      menuOpen: ref(false),
      query: ref(''),
      sort: ref('recent'),
      view: ref('grid'),
      kindFilter: ref('all'),
      favOnly: ref(false),
      projectOptions,
      chips,
    }),
    template: `
      <div :style="mobile ? 'width:390px;max-width:100%' : 'max-width:1100px'">
        <LibraryHeader :mobile="mobile" :tab="tab" :history-count="8" :assets-count="12"
          @update:tab="tab = $event">
          <template #project>
            <LibraryProjectBar :mobile="mobile" :project-value="projectValue" :project-options="projectOptions"
              @update:project-value="projectValue = $event" />
          </template>
        </LibraryHeader>
        <LibraryFilterBar :mobile="mobile" :query="query" :sort="sort" :view="view"
          :kind-filter="kindFilter" :fav-only="favOnly" :chips="chips"
          @update:query="query = $event" @update:sort="sort = $event" @update:view="view = $event"
          @update:kind-filter="kindFilter = $event" @update:fav-only="favOnly = $event">
          <template #actions>
            <LibraryProjectMenu :menu-open="menuOpen" project-kind="영상" scope="project" current-project="브랜드 필름"
              @toggle-menu="menuOpen = !menuOpen" />
          </template>
        </LibraryFilterBar>
      </div>`,
  })
}

export const Full: Story = { name: '상단 전체 (PC)', render: headerSetup(false) }
export const Mobile: Story = { name: '상단 전체 (모바일 390px)', render: headerSetup(true) }

export const States: Story = {
  name: '탭 · 칩 상태 (기본/선택/비활성)',
  render: () => ({
    components: { LibraryChip, LibraryTab },
    setup: () => ({ kind: ref('video') }),
    template: `
      <div style="display:flex;flex-direction:column;gap:20px;max-width:640px">
        <div>
          <h3 style="font-size:14px;font-weight:600;color:var(--x-text);margin:0 0 8px">탭 (LibraryTab)</h3>
          <div role="tablist" aria-label="예시 탭" style="display:flex;width:fit-content;gap:4px;border:1px solid var(--x-border);background:var(--x-card-muted);border-radius:var(--x-radius-lg);padding:4px">
            <LibraryTab :selected="false" :count="8">생성 기록</LibraryTab>
            <LibraryTab :selected="true" :count="12">에셋</LibraryTab>
            <LibraryTab :selected="false" disabled>비활성</LibraryTab>
          </div>
        </div>
        <div>
          <h3 style="font-size:14px;font-weight:600;color:var(--x-text);margin:0 0 8px">칩 (LibraryChip)</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            <LibraryChip :selected="kind === 'all'" @click="kind = 'all'">전체 <span style="font-size:11px;opacity:.7">12</span></LibraryChip>
            <LibraryChip :selected="kind === 'video'" @click="kind = 'video'">영상 <span style="font-size:11px;opacity:.7">4</span></LibraryChip>
            <LibraryChip :selected="false" disabled>비활성</LibraryChip>
          </div>
        </div>
      </div>`,
  }),
}

export const Tokens: Story = {
  name: '쓰는 토큰',
  render: () => ({
    setup: () => ({
      tokens: [
        ['--x-brand', '선택된 탭 강조 (노랑은 이것 하나)'],
        ['--x-on-brand', '노랑 위 글자'],
        ['--x-elevated', '버튼·입력 배경'],
        ['--x-card-muted', '탭·보기 전환 배경'],
        ['--x-border', '테두리'],
        ['--x-text / --x-text-2 / --x-text-3', '글자 단계'],
        ['--x-radius-lg / --x-radius-md / --x-radius-pill', '모서리 12 / 8 / 999'],
        ['--x-touch-min', '버튼·입력 높이 44px'],
        ['--x-space-*', '간격 스케일 (4px 그리드)'],
        ['--x-shadow-pop', '프로젝트 메뉴 그림자'],
      ],
    }),
    template: `
      <div style="max-width:640px;display:flex;flex-direction:column;gap:8px">
        <div v-for="[name, desc] in tokens" :key="name" style="display:flex;align-items:center;gap:12px">
          <span :style="{ width:'28px', height:'28px', flex:'0 0 28px', borderRadius:'var(--x-radius-md)', border:'1px solid var(--x-border)', background:'var(' + name.split(' ')[0] + ')' }"></span>
          <code style="font-size:12px;color:var(--x-text)">{{ name }}</code>
          <span style="font-size:12px;color:var(--x-text-2)">{{ desc }}</span>
        </div>
        <p style="font-size:12px;color:var(--x-text-3);margin:8px 0 0">전체 토큰 목록은 기초/디자인 토큰 스토리를 보세요.</p>
      </div>`,
  }),
}
