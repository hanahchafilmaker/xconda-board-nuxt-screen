// 라이브러리 에셋의 프로젝트 연결 규칙 (2026-12-25 Cha).
// 다른 프로젝트의 에셋을 가져오면 복사본을 만들지 않고 원본에 연결한다. 원본은 project 하나, 연결은 links.
export interface Linkable { id: number, project: string, links?: string[] }

export const inProject = (item: Linkable, name: string) => item.project === name || !!item.links?.includes(name)
/** 원본은 다른 프로젝트에 있고 이 프로젝트에는 연결만 된 에셋인가 */
export const isLinkedTo = (item: Linkable, name: string) => item.project !== name && inProject(item, name)
export const hasLinks = (item: Linkable) => !!item.links?.length

export function linkTo<T extends Linkable>(list: T[], ids: Set<number>, name: string): T[] {
  return list.map(i => ids.has(i.id) && !inProject(i, name) ? { ...i, links: [...(i.links ?? []), name] } : i)
}
export function unlinkFrom<T extends Linkable>(list: T[], ids: Set<number>, name: string): T[] {
  return list.map(i => ids.has(i.id) ? { ...i, links: (i.links ?? []).filter(p => p !== name) } : i)
}
export function renameProjectIn<T extends Linkable>(list: T[], from: string, to: string): T[] {
  return list.map(i => ({ ...i, project: i.project === from ? to : i.project, links: i.links?.map(p => p === from ? to : p) }))
}
