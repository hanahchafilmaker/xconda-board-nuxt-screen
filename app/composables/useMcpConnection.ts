// MCP 연결 여부 목업 상태 — 상단 MCP 목적지 분기(연결 전 소개 43 / 연결 후 연결 관리 44)와
// 연결 관리 화면(44)의 상태 전환이 같은 값을 공유한다. 기본은 연결 전 (Cha 결정 2026-12-15).
export function useMcpConnection() {
  return useState<boolean>('mcp-connected', () => false)
}
