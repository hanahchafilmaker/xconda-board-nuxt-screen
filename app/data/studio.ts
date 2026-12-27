// 스튜디오 화면·모드 정본 (서비스 셸 헤더·햄버거·도구 검색·화면 모드 탭이 같이 쓴다).
// 스튜디오 화면 6개 (Cha 2026-12-17, IA v0.9): 이미지 3(준비·제작·다듬기) · 영상 3(준비·제작·다듬기).
// 오디오는 별도 분류 없이 영상 다듬기 화면의 오디오 탭이다. 영상 편집 기능은 없다 (Cha 2026-12-17).
// 도구 차이는 화면 안 모드 탭·선택지로 두고, 도구 이름은 모드 탭과 검색에 남긴다.
// 기존 화면 주소(시트 7·8·9, 이미지 도구 12, 보드 41·42 등)는 해당 화면의
// 모드 주소(?mode=)로 연결해 딥링크를 유지한다. 화면 파일은 건드리지 않는다.
export type StudioMode = { id: string, label: string, en: string, tool?: string, screen?: number, moScreen?: number }
export type StudioScreen = {
  id: string, head: string, stage: string, label: string, en: string
  screen: number, moScreen: number, screens: number[], moScreens: number[]
  modes: StudioMode[]
}
export const STUDIO_SCREENS: StudioScreen[] = [
  { id: 'sheet', head: '이미지', stage: '준비', label: '시트', en: 'Prepare · Sheets', screen: 7, moScreen: 7, screens: [7, 8, 9], moScreens: [7, 8, 9], modes: [
    { id: 'character', label: '캐릭터 시트', en: 'Character Sheet', screen: 7, moScreen: 7 },
    { id: 'background', label: '배경 시트', en: 'Background Sheet', screen: 8, moScreen: 8 },
    { id: 'turn', label: '360° 공간 턴', en: 'Turn', screen: 9, moScreen: 9 },
  ] },
  { id: 'image-create', head: '이미지', stage: '제작', label: '이미지 생성', en: 'Create · Image Generator', screen: 10, moScreen: 10, screens: [10], moScreens: [10], modes: [
    { id: 'generate', label: '이미지 생성', en: 'Image Generator', screen: 10, moScreen: 10 },
  ] },
  { id: 'image-polish', head: '이미지', stage: '다듬기', label: '이미지 다듬기', en: 'Polish · Image', screen: 12, moScreen: 12, screens: [12], moScreens: [12], modes: [
    { id: 'face-swap', label: '얼굴 바꾸기', en: 'Face Swap', tool: 'face-swap' },
    { id: 'cloth-swap', label: '의상 바꾸기', en: 'ClothSwap', tool: 'cloth-swap' },
    { id: 'expression', label: '표정 변환', en: 'Expression Transformer', tool: 'expression' },
    { id: 'art-director', label: '아트 디렉터 프로', en: 'Art Director Pro', tool: 'art-director' },
    { id: 'background-blend', label: '이미지 블렌드', en: 'Cinematic Image Blender', tool: 'background-blend' },
    { id: 'auto-angle', label: '자동 앵글', en: 'Auto Angle Generator', tool: 'auto-angle' },
    { id: 'spin-angle', label: '스핀 앵글', en: 'SpinAngle', tool: 'spin-angle' },
    { id: 'arw-view', label: '화살표 시점', en: 'Arrow View', tool: 'arw-view' },
  ] },
  { id: 'board', head: '영상', stage: '준비', label: '스토리보드', en: 'Prepare · Storyboard', screen: 41, moScreen: 41, screens: [41, 42], moScreens: [41, 42], modes: [
    { id: 'flex', label: '플렉스보드', en: 'Flex Board', screen: 41, moScreen: 41 },
    { id: 'blocking', label: '블로킹보드', en: 'Blocking Board', screen: 42, moScreen: 42 },
  ] },
  { id: 'video', head: '영상', stage: '제작', label: '영상', en: 'Create · Video', screen: 13, moScreen: 13, screens: [13, 14], moScreens: [13, 14], modes: [
    { id: 'general', label: '일반', en: 'General', screen: 13, moScreen: 13 },
    { id: 'directors-cut', label: '디렉터스 컷', en: "Director's Cut", tool: 'directors-cut' },
    { id: 'drct-seq', label: '디렉터스 시퀀스', en: "Director's Sequence", tool: 'drct-seq' },
  ] },
  { id: 'post', head: '영상', stage: '다듬기', label: '', en: 'Polish', screen: 16, moScreen: 16, screens: [16], moScreens: [16], modes: [
    { id: 'cine-grade', label: '색보정', en: 'CineGrade AI', tool: 'cine-grade' },
    { id: 'upscale-image', label: '이미지 업스케일', en: 'Upscaler', tool: 'upscale' },
    { id: 'upscale-video', label: '영상 업스케일', en: 'Video Upscaler', tool: 'video-upscale' },
    { id: 'lipsync', label: '립싱크', en: 'Audio · Lip Sync', tool: 'lipsync' },
    { id: 'bgm', label: '배경음악 생성', en: 'Audio · Background Music', tool: 'bgm' },
  ] },
]
// 레퍼런스 소스로 흡수된 도구(독립 화면 없음): 검색에서만 찾고 만들기 화면에서 연다.
export const STUDIO_ABSORBED: (StudioMode & { screenId: string })[] = [
  { id: 'scene-snap', label: '씬 스냅', en: 'SceneSnap', tool: 'scene-snap', screenId: 'video' },
  { id: 'youtube-ref', label: '유튜브 레퍼런스', en: 'YouTube Ref', tool: 'youtube-ref', screenId: 'video' },
]

// 메뉴·검색 표기 (헤더 스튜디오 ▾·햄버거·도구 찾기·모드 탭 공용). 한국어 외에는 영문 표기.
export type StudioMenuRow = { label: string, screen: number, moScreen: number, mode: string }
export function studioScreenLabel(def: StudioScreen, lang: string): string {
  return lang === 'ko' ? (def.label ? `${def.stage}·${def.label}` : def.stage) : def.en
}
export function studioModeLabel(mode: StudioMode, lang: string): string {
  return lang === 'ko' ? mode.label : mode.en
}
// 메뉴 행 (Cha 2026-12-17): 준비·스토리보드는 플렉스보드·블로킹보드 한 행씩.
// 영상 준비 화면은 메뉴 행만 나눠 각 모드로 바로 들어간다.
export function studioMenuRows(def: StudioScreen, lang: string): StudioMenuRow[] {
  if (def.id === 'board') {
    return [
      { label: lang === 'ko' ? '플렉스보드' : 'Flex Board', screen: 41, moScreen: 41, mode: 'flex' },
      { label: lang === 'ko' ? '블로킹보드' : 'Blocking Board', screen: 42, moScreen: 42, mode: 'blocking' },
    ]
  }
  return [{ label: studioScreenLabel(def, lang), screen: def.screen, moScreen: def.moScreen, mode: def.modes[0]!.id }]
}
