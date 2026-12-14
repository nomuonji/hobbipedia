export const normalize=s=>String(s??"").normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
export function searchLibrary(entries,query,type=""){
 const tokens=normalize(query).trim().split(/\s+/).filter(Boolean);
 if(!tokens.length&&!type)return [];
 return entries.filter(e=>!type||e.type===type).map(e=>{
 const title=normalize(e.title),body=normalize(e.description+" "+e.keywords);
 if(!tokens.every(t=>title.includes(t)||body.includes(t)))return null;
 return {e,score:tokens.reduce((s,t)=>s+(title===t?20:title.includes(t)?8:1),0)};
 }).filter(Boolean).sort((a,b)=>b.score-a.score||a.e.title.localeCompare(b.e.title,"ja")).map(x=>x.e);
}
