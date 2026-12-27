// 작업 도구 패널(components/shell/OperatingToolPanel.vue)의 도구별 설명·입력 칸 정본.
// 도구마다 다른 것은 레퍼런스 슬롯 개수·이름과 프롬프트 아래 선택지뿐이다.
// 프리뷰에 전용 화면이 없는 툴: 운영 레포 페이지(app/pages/studio/*.vue,
// app/pages/seedaudio/studio.vue)의 구조(왼쪽 작업 패널·오른쪽 결과)와
// 라벨(i18n ko_KR)을 가져와 공통 패널로 재구현한다. 계산 로직은 복사하지 않는다.
export type OpField = { label: string, kind: 'upload' | 'select' | 'text' | 'textarea' | 'chips' | 'seconds', hint?: string, options?: string[] }
export const OPERATING_TOOLS: Record<string, { desc: string, fields: OpField[] }> = {
  'face-swap': { desc: '원본 이미지의 얼굴을 다른 얼굴로 교체하세요. 브러시로 교체할 얼굴의 영역을 선택한 뒤, 새로운 얼굴 이미지를 업로드하면 얼굴이 교체됩니다.', fields: [
    { label: '모델', kind: 'select' },
    { label: '원본 이미지', kind: 'upload', hint: '교체하고자 하는 영역을 브러시로 색칠' },
    { label: '교체할 이미지', kind: 'upload' },
  ] },
  'expression': { desc: '이미지 속 캐릭터의 표정을 자유롭게 변경하세요. 카메라 조건(시점, 샷, 앵글)을 활용해 이미지 속 인물의 표정을 자유롭게 변경할 수 있습니다.', fields: [
    { label: '원본 이미지', kind: 'upload' },
    { label: '프롬프트', kind: 'textarea' },
    { label: '카메라 시점/ 위치 (선택 사항)', kind: 'chips' },
    { label: '샷 크기/ 촬영 거리', kind: 'chips' },
    { label: '카메라 앵글/ 높이', kind: 'chips' },
  ] },
  'cloth-swap': { desc: '교체할 의상 영역을 브러시로 선택한 뒤, 참조 의상 이미지를 업로드하면 AI가 의상을 교체합니다.', fields: [
    { label: '원본 이미지', kind: 'upload', hint: '교체할 의상 영역을 브러시로 칠하세요.' },
    { label: '참조 의상', kind: 'upload' },
  ] },
  'upscale': { desc: '저해상도 이미지를 4K 화질로 변환하세요. AI가 디테일을 높여, 더 선명하고 또렷한 결과물을 만듭니다.', fields: [
    { label: '모델', kind: 'select' },
    { label: '원본 이미지', kind: 'upload' },
    { label: '보정 모델', kind: 'select' },
    { label: '보정 기준', kind: 'select' },
    { label: '결과물 형식', kind: 'select' },
    { label: '얼굴 보정', kind: 'chips' },
    { label: '변형 정도', kind: 'chips' },
  ] },
  'cine-grade': { desc: '참조할 영화 스틸 이미지를 업로드하면 AI가 색보정, 대비, 분위기를 당신의 사진에 즉시 적용합니다.', fields: [
    { label: '내 사진', kind: 'upload', hint: '편집할 사진 업로드' },
    { label: '참조할 영화 스틸', kind: 'upload', hint: '참조할 사진 업로드' },
  ] },
  'background-blend': { desc: '인물과 배경을 하나의 이미지로 자연스럽게 합성하여 시네마틱한 분위기를 연출합니다.', fields: [
    { label: '인물 이미지 업로드', kind: 'upload' },
    { label: '배경 이미지 업로드', kind: 'upload' },
    { label: '프롬프트', kind: 'textarea' },
  ] },
  'auto-angle': { desc: '이미지 한 장으로 최대 34개의 카메라 앵글을 자동으로 생성하세요.', fields: [
    { label: '원본 이미지', kind: 'upload' },
    { label: '카메라 앵글', kind: 'chips', hint: '전체 선택 / 전체 해제' },
  ] },
  'spin-angle': { desc: '원을 그려 카메라 위치를 지정하고 화살표로 방향을 표시하세요. AI가 해당 시점의 이미지를 생성합니다.', fields: [
    { label: '원본 이미지', kind: 'upload', hint: '시작하려면 이미지를 업로드하세요.' },
    { label: '원 = 카메라 · 화살표 = 방향', kind: 'chips', options: ['원', '화살표', '지우기', '새 이미지'] },
  ] },
  'arw-view': { desc: '이미지를 업로드한 뒤, 화살표를 그려 원하는 시점을 지정하면 AI가 해당 시점의 장면을 생성합니다.', fields: [
    { label: '원본 이미지', kind: 'upload', hint: '시작하려면 이미지를 업로드하세요.' },
  ] },
  'directors-cut': { desc: '이미지 엔진과 감독/아트 스타일을 선택한 뒤 시나리오를 작성하세요. AI가 9컷 스토리보드를 생성합니다.', fields: [
    { label: '이미지 엔진 선택', kind: 'chips' },
    { label: '연도', kind: 'text' },
    { label: '장소', kind: 'text' },
    { label: '시나리오', kind: 'textarea', hint: '시나리오 입력.' },
    { label: '감독 스타일', kind: 'chips' },
    { label: '아트 스타일', kind: 'chips' },
    { label: '제품/ 모델 이미지 (선택 사항)', kind: 'upload', hint: '제품 · 모델' },
  ] },
  'art-director': { desc: 'AI가 얼굴, 의상, 배경의 일관성을 유지하는 9컷 시네마틱 스토리보드를 생성합니다.', fields: [
    { label: '이미지 엔진 선택', kind: 'chips' },
    { label: '시나리오', kind: 'textarea', hint: '시나리오 입력.' },
    { label: '배경 이미지', kind: 'upload', hint: '배경 이미지를 업로드하면 모든 컷에서 건축 구조, 가구, 조명, 소품 배치가 동일하게 유지됩니다.' },
    { label: '배역 이름', kind: 'text' },
    { label: '얼굴 ID', kind: 'upload' },
    { label: '의상 참조', kind: 'upload' },
  ] },
  'scene-snap': { desc: '참조 이미지를 업로드하면 AI가 이를 분석해 6개의 키프레임으로 구성된 시네마틱 스토리보드를 생성합니다.', fields: [
    { label: '참조 이미지', kind: 'upload' },
  ] },
  'youtube-ref': { desc: '영상 링크를 붙여넣으면 AI가 영상의 비주얼 스타일을 분석해 9컷 시네마틱 스토리보드를 생성합니다.', fields: [
    { label: '유튜브 주소', kind: 'text' },
    { label: '인물 레퍼런스 (선택 사항)', kind: 'upload', hint: '신체/ 의상 · 얼굴' },
  ] },
  'drct-seq': { desc: '키프레임을 업로드해 캐릭터를 고정하고 시놉시스를 작성하면 AI가 하나의 이야기로 이어지는 8컷을 생성합니다.', fields: [
    { label: '키프레임', kind: 'upload', hint: '시작하려면 키프레임을 업로드하세요.' },
    { label: '시놉시스 (선택 사항)', kind: 'textarea', hint: '스토리, 분위기, 배경을 작성하세요.' },
    { label: '연출 노트', kind: 'textarea', hint: '다음 장면은 시네마틱한 긴장감을 강조해 연출하세요.' },
  ] },
  'video-upscale': { desc: '영상의 해상도를 최대 4K까지 높입니다. 만든 영상을 고르거나 직접 올리세요.', fields: [
    { label: '원본 영상', kind: 'upload' },
    { label: '목표 해상도', kind: 'chips' },
    { label: '프레임률', kind: 'select' },
    { label: '장면', kind: 'select' },
    { label: '비트레이트', kind: 'select' },
    { label: '색심도', kind: 'chips' },
  ] },
  'lipsync': { desc: '영상과 오디오 파일을 업로드하면 AI가 음성에 맞춰 입 모양을 자동으로 동기화합니다.', fields: [
    { label: '원본 영상', kind: 'upload' },
    { label: '오디오', kind: 'upload' },
    // 대사 타이밍은 프롬프트 아래 추가 기능에서 초 단위로 (결-53)
    { label: '대사 시작 (초)', kind: 'seconds', hint: '영상에서 대사가 시작되는 시각이에요' },
    { label: '대사 끝 (초)', kind: 'seconds', hint: '비워 두면 오디오 길이에 맞춰요' },
  ] },
  'bgm': { desc: '영상의 분위기에 맞는 배경음악을 만들어요. 만든 음악은 립싱크 결과와 라이브러리에서 바로 쓸 수 있어요.', fields: [
    { label: '원본 영상 (선택 사항)', kind: 'upload', hint: '영상을 넣으면 장면 분위기를 읽어요' },
    { label: '분위기', kind: 'chips', options: ['잔잔한', '긴장감', '밝은', '웅장한'] },
    { label: '길이', kind: 'chips', options: ['15초', '30초', '1분'] },
    { label: '프롬프트', kind: 'textarea', hint: '원하는 악기와 분위기를 적어 주세요' },
  ] },
  'seed-audio': { desc: '시드오디오 스튜디오', fields: [
    { label: '스튜디오 설정', kind: 'select' },
    { label: '목소리', kind: 'select' },
    { label: '길이', kind: 'chips' },
  ] },
}
