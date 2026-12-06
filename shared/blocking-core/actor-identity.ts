/* Ported faithfully from hanahchafilmaker/xconda-board (blocking-core 0.3.1).
   See shared/blocking-core/README.md for the source map. Logic is unchanged;
   only the UMD wrapper was replaced with ESM and parameters were typed `any`
   (the original JS is untyped — the typed public surface lives in types.ts
   and index.ts). */
/* Canonical actor identity matching across board IDs, XCONDA IDs and display aliases. */
const raw=(value?: any) =>String(value==null?'':value).normalize('NFKC').trim();
export const key=(value?: any) =>raw(value).toLowerCase().replace(/[_-]+/g,' ').replace(/\s+/g,' ');
export const compactKey=(value?: any) =>raw(value).toLowerCase().replace(/[\s_-]+/g,'');
export const values=(value?: any) =>{
  if(value==null)return [];
  if(typeof value!=='object')return [value];
  const aliases=Array.isArray(value.aliases)?value.aliases:[];
  const refs=[value.id,value.boardId,value.actorId,value.sourceId,value.targetId,
    value.name,value.displayName,...aliases];
  return refs.filter((item?: any) =>item!=null&&String(item).trim());
};
export const tokens=(value?: any) =>{
  const result=new Set();
  values(value).forEach((item?: any) =>{
    const original=raw(item);if(!original)return;
    result.add(original);
    result.add(original.toLowerCase());
    const normalized=key(original),compact=compactKey(original);
    if(normalized.trim())result.add(normalized);
    if(compact)result.add(compact);
  });
  return result;
};
export const matches=(reference?: any, actor?: any)=>{
  const wanted=tokens(reference);if(!wanted.size||!actor)return false;
  return [...tokens(actor)].some((token?: any) =>wanted.has(token));
};
export const resolve=(reference?: any, actors?: any)=> {
  const list=(actors||[]).filter((actor?: any) =>actor&&typeof actor==='object');
  const refs=reference&&typeof reference==='object'
    ? [reference.id,reference.boardId,reference.actorId,reference.sourceId,reference.targetId].filter((v?: any) =>v!=null)
    : [reference];
  const exact=list.filter((actor?: any) =>refs.some((ref?: any) =>[actor.id,actor.boardId,actor.actorId,actor.sourceId]
    .some((id?: any) =>id!=null&&raw(id)===raw(ref))));
  if(exact.length) return exact.length===1?exact[0]:null;
  const normalized=list.filter((actor?: any) =>refs.some((ref?: any) =>raw(ref)&&[actor.id,actor.boardId,actor.actorId,actor.sourceId]
    .some((id?: any) =>id!=null&&compactKey(ref)&&compactKey(id)===compactKey(ref))));
  if(normalized.length) return normalized.length===1?normalized[0]:null;
  const candidates=list.filter((actor?: any) =>matches(reference,actor));
  return candidates.length===1?candidates[0]:null;
};
