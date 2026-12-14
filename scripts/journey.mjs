import {matches} from "./filter.mjs";
export function findTrials(hobbies,criteria={}){
 const seen=new Set(),first=[],rest=[];
 for(const h of hobbies.filter(h=>matches(h,criteria))){if(seen.has(h.category))rest.push(h);else{seen.add(h.category);first.push(h);}}
 return [...first,...rest];
}
export function normalizePlan(raw,hobbies){
 const valid=new Set(hobbies.map(h=>h.id)),seen=new Set();
 if(!Array.isArray(raw))return [];
 return raw.filter(p=>p&&valid.has(p.id)&&!seen.has(p.id)&&seen.add(p.id)).slice(0,3).map(p=>({id:p.id,done:p.done===true,verdict:["again","later","stop"].includes(p.verdict)?p.verdict:"",note:typeof p.note==="string"?p.note.slice(0,500):""}));
}
